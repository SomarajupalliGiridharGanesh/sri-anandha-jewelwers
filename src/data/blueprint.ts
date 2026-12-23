export interface DynamoTableSpec {
  name: string;
  partitionKey: string;
  sortKey: string;
  attributes: string;
  billing: string;
  purpose: string;
}

export const DYNAMODB_TABLES: DynamoTableSpec[] = [
  {
    name: 'saj_users',
    partitionKey: 'email (S)',
    sortKey: '—',
    attributes: 'user_id, full_name, password_hash, created_at',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Stores registered customer accounts with Werkzeug scrypt/pbkdf2 hashed credentials.'
  },
  {
    name: 'saj_jewelry',
    partitionKey: 'item_id (S)',
    sortKey: '—',
    attributes: 'sku, name, category, price_inr, weight_g, purity, craft, image_key',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Read-heavy exhibition catalog browsed on the storefront and product detail pages.'
  },
  {
    name: 'saj_wishlist',
    partitionKey: 'user_id (S)',
    sortKey: 'item_id (S)',
    attributes: 'saved_at, name_snapshot, price_inr',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Saves each authenticated customer’s favorite wedding jewelry pieces.'
  },
  {
    name: 'saj_cart',
    partitionKey: 'user_id (S)',
    sortKey: 'item_id_variant (S)',
    attributes: 'item_id, variant, quantity, updated_at',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Persists shopping bag items and quantities between browser sessions.'
  },
  {
    name: 'saj_coupons',
    partitionKey: 'user_id (S)',
    sortKey: 'coupon_code (S)',
    attributes: 'discount_pct, quiz_score, earned_at, expires_at, used, order_id',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Records earned 10% quiz reward coupons with conditional atomic redemption at checkout.'
  },
  {
    name: 'saj_orders',
    partitionKey: 'user_id (S)',
    sortKey: 'order_id (S)',
    attributes: 'items, subtotal_inr, coupon_code, discount_inr, gst_inr, total_inr, status',
    billing: 'PAY_PER_REQUEST',
    purpose: 'Immutable order receipts linked to user profiles for dashboard history tracking.'
  }
];

export const IAM_POLICY_JSON = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "CatalogReadOnly",
      "Effect": "Allow",
      "Action": [
        "dynamodb:Scan",
        "dynamodb:GetItem",
        "dynamodb:Query"
      ],
      "Resource": "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_jewelry"
    },
    {
      "Sid": "CustomerDataLeastPrivilege",
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query"
      ],
      "Resource": [
        "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_users",
        "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_wishlist",
        "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_cart",
        "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_coupons",
        "arn:aws:dynamodb:ap-south-1:ACCOUNT_ID:table/saj_orders"
      ]
    },
    {
      "Sid": "ApplicationLogsOnly",
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "arn:aws:logs:ap-south-1:ACCOUNT_ID:log-group:/sri-anandha-jewelers/*"
    }
  ]
}`;

export const SECURITY_GROUP_RULES = [
  { direction: 'Inbound', protocol: 'TCP', port: '443', source: '0.0.0.0/0', purpose: 'HTTPS storefront traffic via Nginx + TLS certificate' },
  { direction: 'Inbound', protocol: 'TCP', port: '80', source: '0.0.0.0/0', purpose: 'HTTP traffic redirected automatically to HTTPS' },
  { direction: 'Inbound', protocol: 'TCP', port: '22', source: 'ADMIN_IP/32', purpose: 'SSH administration restricted strictly to your public IP' },
  { direction: 'Inbound', protocol: 'TCP', port: '5000', source: '127.0.0.1 only', purpose: 'Flask/Gunicorn binds locally — never exposed directly to internet' },
  { direction: 'Outbound', protocol: 'TCP', port: '443', source: 'DynamoDB VPC Endpoint / AWS', purpose: 'Encrypted boto3 API calls using EC2 IAM Instance Profile role' }
];

export const FLASK_APP_SNIPPET = `from datetime import datetime, timedelta, timezone
from decimal import Decimal
import os, secrets, uuid
import boto3
from boto3.dynamodb.conditions import Key
from botocore.exceptions import ClientError
from flask import Flask, redirect, render_template, request, session, url_for, flash
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = os.environ["FLASK_SECRET_KEY"]

# No AWS access keys needed: boto3 automatically assumes the EC2 IAM Role
dynamodb = boto3.resource("dynamodb", region_name="ap-south-1")
users_tbl = dynamodb.Table("saj_users")
jewelry_tbl = dynamodb.Table("saj_jewelry")
wishlist_tbl = dynamodb.Table("saj_wishlist")
cart_tbl = dynamodb.Table("saj_cart")
coupons_tbl = dynamodb.Table("saj_coupons")
orders_tbl = dynamodb.Table("saj_orders")


def require_login():
    return "user_id" in session


@app.route("/register", methods=["POST"])
def register():
    email = request.form["email"].strip().lower()
    users_tbl.put_item(
        Item={
            "email": email,
            "user_id": str(uuid.uuid4()),
            "full_name": request.form["full_name"].strip(),
            "password_hash": generate_password_hash(request.form["password"]),
            "created_at": datetime.now(timezone.utc).isoformat(),
        },
        ConditionExpression="attribute_not_exists(email)",
    )
    return redirect(url_for("login"))


@app.route("/wishlist/add/<item_id>", methods=["POST"])
def wishlist_add(item_id):
    if not require_login():
        return redirect(url_for("login"))
    item = jewelry_tbl.get_item(Key={"item_id": item_id}).get("Item")
    if item:
        wishlist_tbl.put_item(Item={
            "user_id": session["user_id"],
            "item_id": item_id,
            "name_snapshot": item["name"],
            "price_inr": item["price_inr"],
            "saved_at": datetime.now(timezone.utc).isoformat(),
        })
    return redirect(url_for("wishlist"))


@app.route("/quiz/submit", methods=["POST"])
def quiz_submit():
    if not require_login():
        return redirect(url_for("login"))
    score = evaluate_answers(request.form)
    if score >= 4:
        code = f"ANANDHA10-{secrets.token_hex(2).upper()}"
        coupons_tbl.put_item(Item={
            "user_id": session["user_id"],
            "coupon_code": code,
            "discount_pct": 10,
            "quiz_score": score,
            "used": False,
            "earned_at": datetime.now(timezone.utc).isoformat(),
            "expires_at": (datetime.now(timezone.utc) + timedelta(days=90)).isoformat(),
        })
        flash(f"Passed ({score}/5)! Coupon {code} saved to your dashboard.")
    return redirect(url_for("dashboard"))


@app.route("/checkout", methods=["POST"])
def checkout():
    if not require_login():
        return redirect(url_for("login"))
    uid = session["user_id"]
    cart_items = cart_tbl.query(KeyConditionExpression=Key("user_id").eq(uid))["Items"]
    subtotal = sum(Decimal(str(i["unit_price_inr"])) * int(i["quantity"]) for i in cart_items)
    coupon_code = request.form.get("coupon_code", "").strip().upper()
    discount = Decimal("0")
    order_id = f"SAJ-{secrets.randbelow(9000) + 1000}"

    if coupon_code:
        try:
            # Atomic conditional update prevents double-redemption race conditions
            coupons_tbl.update_item(
                Key={"user_id": uid, "coupon_code": coupon_code},
                UpdateExpression="SET used = :t, order_id = :oid",
                ConditionExpression="attribute_exists(coupon_code) AND used = :f",
                ExpressionAttributeValues={":t": True, ":f": False, ":oid": order_id},
            )
            discount = (subtotal * Decimal("0.10")).quantize(Decimal("1"))
        except ClientError as exc:
            if exc.response["Error"]["Code"] == "ConditionalCheckFailedException":
                flash("Coupon is invalid or has already been redeemed.")
                return redirect(url_for("checkout"))
            raise

    taxable = subtotal - discount
    gst = (taxable * Decimal("0.03")).quantize(Decimal("1"))
    orders_tbl.put_item(Item={
        "user_id": uid,
        "order_id": order_id,
        "items": cart_items,
        "subtotal_inr": subtotal,
        "coupon_code": coupon_code or "NONE",
        "discount_inr": discount,
        "gst_inr": gst,
        "total_inr": taxable + gst,
        "status": "Confirmed",
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return redirect(url_for("dashboard"))`;

export const SETUP_TABLES_SNIPPET = `import boto3

dynamodb = boto3.resource("dynamodb", region_name="ap-south-1")

TABLE_DEFINITIONS = [
    ("saj_users", [("email", "HASH")], [("email", "S")]),
    ("saj_jewelry", [("item_id", "HASH")], [("item_id", "S")]),
    ("saj_wishlist", [("user_id", "HASH"), ("item_id", "RANGE")], [("user_id", "S"), ("item_id", "S")]),
    ("saj_cart", [("user_id", "HASH"), ("item_id_variant", "RANGE")], [("user_id", "S"), ("item_id_variant", "S")]),
    ("saj_coupons", [("user_id", "HASH"), ("coupon_code", "RANGE")], [("user_id", "S"), ("coupon_code", "S")]),
    ("saj_orders", [("user_id", "HASH"), ("order_id", "RANGE")], [("user_id", "S"), ("order_id", "S")]),
]

for table_name, keys, attrs in TABLE_DEFINITIONS:
    dynamodb.create_table(
        TableName=table_name,
        KeySchema=[{"AttributeName": k, "KeyType": t} for k, t in keys],
        AttributeDefinitions=[{"AttributeName": a, "AttributeType": ty} for a, ty in attrs],
        BillingMode="PAY_PER_REQUEST",  # Scale-to-zero serverless cost model
    )
    print(f"Created {table_name}")`;

export const QA_CHECKLIST_ITEMS = [
  {
    id: 'qa-auth',
    title: 'Login Protection on Protected Views',
    detail: 'Verify signed-out visitors attempting to open Wishlist, Checkout, or save a quiz coupon are redirected to Sign In / Register.'
  },
  {
    id: 'qa-wishlist',
    title: 'Wishlist Save & Move to Bag',
    detail: 'Save a piece (e.g., Lakshmi Kasu Mala) to Wishlist, refresh the browser, confirm persistence, then move it to Shopping Bag.'
  },
  {
    id: 'qa-quiz-fail',
    title: 'Quiz Below Passing Threshold',
    detail: 'Score 3/5 or lower and verify educational feedback is shown with zero discount coupon issued.'
  },
  {
    id: 'qa-quiz-pass',
    title: 'Quiz Pass & Coupon Issuance',
    detail: 'Score 4/5 or 5/5 while signed in, confirm a unique ANANDHA10-XXXX coupon appears on the User Dashboard.'
  },
  {
    id: 'qa-checkout-discount',
    title: 'Checkout Discount Calculation',
    detail: 'Apply the earned 10% coupon during checkout and confirm subtotal, 10% discount, 3% GST, and total match tabular arithmetic.'
  },
  {
    id: 'qa-coupon-reuse',
    title: 'Single-Use Coupon Enforcement',
    detail: 'Attempt to apply the redeemed coupon on a second order and verify rejection (mirroring DynamoDB ConditionExpression).'
  },
  {
    id: 'qa-iam',
    title: 'IAM Least-Privilege & Security Group Audit',
    detail: 'Confirm EC2 uses an IAM Instance Profile (no hardcoded keys), port 5000 stays private, and SSH port 22 is IP-restricted.'
  }
];
