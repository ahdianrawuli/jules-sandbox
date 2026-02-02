from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

# Sample Menu Data
MENU = [
    {"id": 1, "name": "Classic Milk Tea", "price": 4.50, "description": "Black tea with milk and tapioca pearls."},
    {"id": 2, "name": "Taro Milk Tea", "price": 5.00, "description": "Sweet and creamy taro root flavor."},
    {"id": 3, "name": "Matcha Latte", "price": 5.25, "description": "Premium matcha green tea with fresh milk."},
    {"id": 4, "name": "Brown Sugar Milk Tea", "price": 5.50, "description": "Rich brown sugar syrup with fresh milk."},
    {"id": 5, "name": "Passion Fruit Tea", "price": 4.75, "description": "Refreshing green tea with passion fruit pulp."}
]

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/menu')
def get_menu():
    return jsonify(MENU)

@app.route('/api/order', methods=['POST'])
def place_order():
    data = request.json
    # In a real app, we would save the order to a database
    print(f"Order received: {data}")
    return jsonify({"message": "Order placed successfully!", "order_id": 123}), 201

if __name__ == '__main__':
    # Disable debug mode for safety, though this is still a dev server
    app.run(debug=False, host='0.0.0.0', port=5000)
