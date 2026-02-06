#!/bin/bash

BASE_URL="http://localhost:3000/v1"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="admin123"
USER_PHONE="1234567890"
OTP="111111"

echo "Step 1: Admin Login..."
ADMIN_LOGIN=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"username\": \"$ADMIN_USERNAME\", \"password\": \"$ADMIN_PASSWORD\"}")
ADMIN_TOKEN=$(echo $ADMIN_LOGIN | grep -oP '"accessToken":"\K[^"]+')

if [ -z "$ADMIN_TOKEN" ]; then
    echo "Admin Login Failed!"
    exit 1
fi
echo "Admin Token obtained."

echo -e "\nStep 2: Creating sample products..."
PRODUCTS=(
    '{"item_name": "Premium Cotton T-Shirt", "item_code": "TS-001", "mrp_rate": 25.00, "sale_rate": 19.99, "qty": 100}'
    '{"item_name": "Slim Fit Denim Jeans", "item_code": "JN-002", "mrp_rate": 60.00, "sale_rate": 45.50, "qty": 50}'
    '{"item_name": "Wireless Noise Cancelling Headphones", "item_code": "HP-003", "mrp_rate": 150.00, "sale_rate": 129.99, "qty": 30}'
    '{"item_name": "Smart Watch Series 5", "item_code": "SW-004", "mrp_rate": 299.00, "sale_rate": 249.00, "qty": 20}'
    '{"item_name": "Mechanical Gaming Keyboard", "item_code": "KB-005", "mrp_rate": 89.00, "sale_rate": 75.00, "qty": 40}'
)

PRODUCT_IDS=()
for p in "${PRODUCTS[@]}"; do
    RESP=$(curl -s -X POST "$BASE_URL/products" \
      -H "Authorization: Bearer $ADMIN_TOKEN" \
      -H "Content-Type: application/json" \
      -d "$p")
    ID=$(echo $RESP | grep -oP '"id":\K[0-9]+')
    PRODUCT_IDS+=($ID)
    NAME=$(echo $RESP | grep -oP '"item_name":"\K[^"]+')
    echo "Created Product: $NAME (ID: $ID)"
done

echo -e "\nStep 3: User Login..."
USER_VERIFY=$(curl -s -X POST "$BASE_URL/users/verify-otp" \
  -H "Content-Type: application/json" \
  -d "{\"phone\": \"$USER_PHONE\", \"otp\": \"$OTP\"}")
USER_TOKEN=$(echo $USER_VERIFY | grep -oP '"accessToken":"\K[^"]+')

if [ -z "$USER_TOKEN" ]; then
    echo "User Login Failed!"
    exit 1
fi
echo "User Token obtained."

echo -e "\nStep 4: Adding items to cart..."
# Add first 3 products to cart
for i in 0 1 2; do
    ID=${PRODUCT_IDS[$i]}
    curl -s -X POST "$BASE_URL/cart/addtocart" \
      -H "Authorization: Bearer $USER_TOKEN" \
      -H "Content-Type: application/json" \
      -d "{\"product_id\": $ID, \"qnty\": $((i + 1))}" > /dev/null
    echo "Added Product ID $ID to cart (Quantity: $((i + 1)))"
done

echo -e "\nStep 5: Final Check - User Cart Contents:"
curl -s -X GET "$BASE_URL/cart" \
  -H "Authorization: Bearer $USER_TOKEN" | json_pp

echo -e "\nDatabase population complete!"
