import unittest
import json
from app import app

class BobaAppTestCase(unittest.TestCase):
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True

    def test_home(self):
        result = self.app.get('/')
        self.assertEqual(result.status_code, 200)
        self.assertIn(b'Boba Bliss', result.data)

    def test_get_menu(self):
        result = self.app.get('/api/menu')
        self.assertEqual(result.status_code, 200)
        data = json.loads(result.data)
        self.assertTrue(len(data) > 0)
        self.assertEqual(data[0]['name'], 'Classic Milk Tea')

    def test_place_order(self):
        order_data = {
            "items": [
                {"id": 1, "name": "Classic Milk Tea", "price": 4.50, "sugar": "50%", "ice": "Less"}
            ]
        }
        result = self.app.post('/api/order', json=order_data)
        self.assertEqual(result.status_code, 201)
        self.assertIn(b'Order placed successfully!', result.data)

if __name__ == '__main__':
    unittest.main()
