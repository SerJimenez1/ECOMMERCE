import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from products.models import Category, Product

# === Categorías ===
categories = [
    {"name": "Figuras Coleccionables", "description": "Modelos detallados de personajes icónicos del anime y videojuegos."},
    {"name": "Funko Pops", "description": "Coleccionables de vinilo de estilo chibi, populares entre los fans."},
    {"name": "Juegos de Cartas", "description": "Cartas coleccionables y competitivas basadas en sagas anime y gaming."},
    {"name": "Juegos de Rol", "description": "Sets y accesorios para juegos de rol, dados, manuales y más."},
    {"name": "Merchandising Anime", "description": "Ropa, llaveros y accesorios inspirados en tus series y juegos favoritos."}
]

for cat in categories:
    Category.objects.get_or_create(name=cat["name"], defaults={"description": cat["description"]})

# === Productos por categoría ===

products_data = {
    "Figuras Coleccionables": [
        ("Figura de Goku Super Saiyan", "Figura articulada de Goku con 20 cm de altura.", 89.90, 15),
        ("Figura de Luffy Gear 5", "Coleccionable de Monkey D. Luffy en su forma Gear 5.", 95.00, 12),
        ("Figura de Levi Ackerman", "Figura de acción del capitán Levi de Attack on Titan.", 99.00, 10),
        ("Figura de Zelda Tears of the Kingdom", "Figura de Zelda detallada de la última entrega.", 110.00, 8),
        ("Figura de Kratos God of War", "Coleccionable de Kratos con Hacha Leviatán.", 120.00, 5),
    ],
    "Funko Pops": [
        ("Funko Pop Pikachu", "Figura Funko Pop de Pikachu edición especial.", 59.90, 25),
        ("Funko Pop Tanjiro", "Tanjiro Kamado de Kimetsu no Yaiba.", 54.90, 18),
        ("Funko Pop Spider-Man 2099", "Edición limitada del multiverso Spider-Man.", 64.90, 10),
        ("Funko Pop Satoru Gojo", "Figura Funko Pop de Gojo con venda blanca.", 58.00, 20),
        ("Funko Pop Link", "Funko Pop clásico de The Legend of Zelda.", 60.00, 15),
    ],
    "Juegos de Cartas": [
        ("Mazo Yu-Gi-Oh! Legend of Blue Eyes", "Set original de cartas Yu-Gi-Oh!", 79.50, 10),
        ("Starter Deck Pokémon", "Baraja inicial Pokémon con cartas básicas y energías.", 69.90, 14),
        ("Magic The Gathering Core Set 2025", "Mazo con 60 cartas coleccionables MTG.", 99.90, 8),
        ("Digimon Card Game Booster", "Paquete con 12 cartas aleatorias de Digimon.", 39.90, 20),
        ("One Piece Card Game Romance Dawn", "Caja de cartas coleccionables One Piece.", 109.00, 7),
    ],
    "Juegos de Rol": [
        ("Manual Dungeons & Dragons 5e", "Libro de reglas para D&D 5ta edición.", 120.00, 8),
        ("Set de Dados Metálicos D20", "Pack de dados metálicos premium para rol.", 45.00, 25),
        ("Pantalla del Dungeon Master", "Accesorio esencial para narradores de D&D.", 60.00, 12),
        ("Guía del Jugador Pathfinder 2e", "Manual avanzado para jugadores experimentados.", 95.00, 6),
        ("Tapete de Batalla Grid 60x60cm", "Tapete reutilizable para juegos de estrategia y rol.", 55.00, 15),
    ],
    "Merchandising Anime": [
        ("Polera de Naruto Shippuden", "Polera 100% algodón con estampado de Naruto.", 69.90, 20),
        ("Gorra de One Piece", "Gorra con el logo del Sombrero de Paja.", 45.00, 25),
        ("Taza de Attack on Titan", "Taza de cerámica con el logo del Cuerpo de Exploración.", 35.00, 30),
        ("Llavero de Totoro", "Llavero de silicona de Mi Vecino Totoro.", 25.00, 50),
        ("Mochila de Demon Slayer", "Mochila con diseño de Tanjiro Kamado.", 85.00, 15),
    ],
}

# === Crear productos ===
for category_name, products in products_data.items():
    category = Category.objects.get(name=category_name)
    for name, desc, price, stock in products:
        Product.objects.get_or_create(
            name=name,
            defaults={
                "description": desc,
                "price": price,
                "stock": stock,
                "category": category
            }
        )

print("✅ 5 categorías y 25 productos creados exitosamente.")
