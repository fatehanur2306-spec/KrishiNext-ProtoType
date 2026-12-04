"""KrishiNext demo dataset, now defined in Python.

This is a faithful 1:1 translation of the original ``renderer/data.js``
dataset (Bangladesh, 2026).  The web UI receives the very same structure from
``/data.js``, so no behaviour or content changed.  Keep this file as the single
source of truth if you want to edit demo records.
"""

from __future__ import annotations

import copy
from typing import Any, Dict, List

FARMERS: List[Dict[str, Any]] = [
    {"id": "f1", "name": "Rahim Farms", "place": "Sherpur, Bogura", "initials": "RF", "rating": 4.9, "since": 2019, "phone": "+880 1712-445 018", "verified": True},
    {"id": "f2", "name": "Karim Agro", "place": "Jhikargacha, Jashore", "initials": "KA", "rating": 4.7, "since": 2020, "phone": "+880 1811-220 341", "verified": True},
    {"id": "f3", "name": "Sundar Orchard", "place": "Chapainawabganj, Rajshahi", "initials": "SO", "rating": 4.8, "since": 2018, "phone": "+880 1913-877 220", "verified": True},
    {"id": "f4", "name": "Nur Poultry", "place": "Sreepur, Gazipur", "initials": "NP", "rating": 4.6, "since": 2021, "phone": "+880 1677-104 552", "verified": True},
    {"id": "f5", "name": "Bogra Farmers Co-op", "place": "Kahaloo, Bogura", "initials": "BF", "rating": 4.5, "since": 2017, "phone": "+880 1521-663 904", "verified": True},
    {"id": "f6", "name": "Green Valley", "place": "Shibpur, Narsingdi", "initials": "GV", "rating": 4.7, "since": 2022, "phone": "+880 1733-908 117", "verified": True},
]

BUYER: Dict[str, Any] = {
    "id": "b1",
    "name": "Green Mart",
    "person": "Nusrat Jahan",
    "place": "Dhanmondi, Dhaka",
    "initials": "NJ",
    "since": 2021,
}

PRODUCTS: List[Dict[str, Any]] = [
    {
        "id": "p1", "name": "Miniket Rice", "kind": "rice", "farmerId": "f1",
        "price": 68, "unit": "kg", "stock": 320, "category": "Grains",
        "harvest": "Milled 3 days ago", "rating": 4.9, "sold": 1240,
        "organic": False, "trend": 2.4,
        "desc": "Fine-grain miniket rice, sun-dried and milled in small batches. High aroma, low broken ratio.",
    },
    {
        "id": "p2", "name": "Fresh Tomatoes", "kind": "tomato", "farmerId": "f2",
        "price": 42, "unit": "kg", "stock": 180, "category": "Vegetables",
        "harvest": "Harvested today", "rating": 4.7, "sold": 980,
        "organic": False, "trend": -3.1,
        "desc": "Firm, deep-red tomatoes picked this morning. Sorted for uniform size before dispatch.",
    },
    {
        "id": "p3", "name": "Himsagar Mango", "kind": "mango", "farmerId": "f3",
        "price": 95, "unit": "kg", "stock": 140, "category": "Fruits",
        "harvest": "Harvested 2 days ago", "rating": 4.8, "sold": 640,
        "organic": True, "trend": 6.2,
        "desc": "Tree-ripened Himsagar from Chapainawabganj. Naturally sweet, fibreless pulp.",
    },
    {
        "id": "p4", "name": "Farm Eggs", "kind": "egg", "farmerId": "f4",
        "price": 11, "unit": "pc", "stock": 900, "category": "Poultry",
        "harvest": "Collected today", "rating": 4.6, "sold": 3120,
        "organic": False, "trend": 0.8,
        "desc": "Free-range farm eggs, graded and candled. Delivered in stackable trays.",
    },
    {
        "id": "p5", "name": "Masoor Dal", "kind": "lentil", "farmerId": "f5",
        "price": 118, "unit": "kg", "stock": 260, "category": "Pulses",
        "harvest": "Milled 5 days ago", "rating": 4.5, "sold": 720,
        "organic": False, "trend": 1.2,
        "desc": "Red lentils from the Bogura co-op, polished without artificial colour.",
    },
    {
        "id": "p6", "name": "Leafy Greens", "kind": "greens", "farmerId": "f6",
        "price": 25, "unit": "kg", "stock": 75, "category": "Vegetables",
        "harvest": "Harvested today", "rating": 4.7, "sold": 1580,
        "organic": True, "trend": 4.5,
        "desc": "Mixed seasonal greens, cut at dawn and packed in ventilated crates.",
    },
    {
        "id": "p7", "name": "Chinigura Rice", "kind": "rice", "farmerId": "f1",
        "price": 92, "unit": "kg", "stock": 210, "category": "Grains",
        "harvest": "Milled 2 days ago", "rating": 4.8, "sold": 830,
        "organic": False, "trend": 3.7,
        "desc": "Aromatic chinigura, the rice used for polao and biryani. Small-batch milled.",
    },
    {
        "id": "p8", "name": "Okra", "kind": "okra", "farmerId": "f2",
        "price": 38, "unit": "kg", "stock": 120, "category": "Vegetables",
        "harvest": "Harvested today", "rating": 4.6, "sold": 410,
        "organic": False, "trend": -1.4,
        "desc": "Tender lady's finger, hand-picked young and packed in 20 kg crates.",
    },
    {
        "id": "p9", "name": "Mustard Seed", "kind": "seed", "farmerId": "f5",
        "price": 74, "unit": "kg", "stock": 300, "category": "Oilseeds",
        "harvest": "Dried 6 days ago", "rating": 4.5, "sold": 260,
        "organic": True, "trend": 2.9,
        "desc": "Small-seed mustard with high oil content, cleaned and moisture-tested.",
    },
    {
        "id": "p10", "name": "Sagor Banana", "kind": "banana", "farmerId": "f6",
        "price": 32, "unit": "kg", "stock": 150, "category": "Fruits",
        "harvest": "Cut 2 days ago", "rating": 4.4, "sold": 690,
        "organic": False, "trend": 1.1,
        "desc": "Sagor variety, cut green so it ripens on the way to your shelf.",
    },
    {
        "id": "p11", "name": "Diamond Potato", "kind": "potato", "farmerId": "f1",
        "price": 28, "unit": "kg", "stock": 800, "category": "Vegetables",
        "harvest": "Lifted 4 days ago", "rating": 4.6, "sold": 2100,
        "organic": False, "trend": -0.6,
        "desc": "Cold-store Diamond potatoes, graded 40–60 mm. Good for fries and curry.",
    },
    {
        "id": "p12", "name": "Red Spinach", "kind": "greens", "farmerId": "f6",
        "price": 22, "unit": "kg", "stock": 60, "category": "Vegetables",
        "harvest": "Harvested today", "rating": 4.5, "sold": 340,
        "organic": True, "trend": 3.3,
        "desc": "Bunched red spinach with tender stems, washed and ready for the shelf.",
    },
]

ORDERS: List[Dict[str, Any]] = [
    {
        "id": "KN-2053", "farmerId": "f1", "buyerId": "b1", "status": "placed",
        "placed": "2026-12-04T07:20:00", "items": [{"pid": "p1", "qty": 80}],
        "note": "Please pack in 20 kg sacks.",
    },
    {
        "id": "KN-2052", "farmerId": "f6", "buyerId": "b1", "status": "confirmed",
        "placed": "2026-12-04T06:05:00",
        "items": [{"pid": "p6", "qty": 25}, {"pid": "p12", "qty": 15}],
    },
    {
        "id": "KN-2051", "farmerId": "f4", "buyerId": "b1", "status": "preparing",
        "placed": "2026-12-03T16:40:00", "items": [{"pid": "p4", "qty": 300}],
    },
    {
        "id": "KN-2050", "farmerId": "f3", "buyerId": "b1", "status": "dispatched",
        "placed": "2026-12-03T11:15:00", "items": [{"pid": "p3", "qty": 40}],
    },
    {
        "id": "KN-2049", "farmerId": "f2", "buyerId": "b1", "status": "dispatched",
        "placed": "2026-12-03T09:10:00",
        "items": [{"pid": "p2", "qty": 60}, {"pid": "p8", "qty": 20}],
    },
    {
        "id": "KN-2048", "farmerId": "f1", "buyerId": "b1", "status": "delivered",
        "placed": "2026-12-02T08:30:00", "items": [{"pid": "p1", "qty": 120}],
    },
    {
        "id": "KN-2046", "farmerId": "f1", "buyerId": "b1", "status": "delivered",
        "placed": "2026-11-29T10:05:00", "items": [{"pid": "p7", "qty": 60}],
    },
    {
        "id": "KN-2045", "farmerId": "f5", "buyerId": "b1", "status": "delivered",
        "placed": "2026-11-28T07:45:00", "items": [{"pid": "p5", "qty": 80}],
    },
]

NOTES: List[Dict[str, Any]] = [
    {
        "id": "n1", "kind": "order", "title": "New order from Green Mart",
        "body": "80 kg Miniket Rice · Tk 5,440", "time": "12 min ago",
        "unread": True, "orderId": "KN-2053",
    },
    {
        "id": "n2", "kind": "price", "title": "Tomato price moved",
        "body": "Down 3.1% at Jashore today", "time": "1 hr ago", "unread": True,
    },
    {
        "id": "n3", "kind": "system", "title": "Payout released",
        "body": "Tk 8,160 settled to your bank", "time": "Yesterday", "unread": False,
    },
]


def snapshot() -> Dict[str, Any]:
    """Return a fresh, JSON-serialisable copy of the demo data."""
    return copy.deepcopy(
        {
            "farmers": FARMERS,
            "buyer": BUYER,
            "products": PRODUCTS,
            "orders": ORDERS,
            "notes": NOTES,
        }
    )
