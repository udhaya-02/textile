const products = [
  // ── MEN ──
  {
    id: 'M001', name: 'Classic Polo Shirt', category: 'men', type: 'Polo Shirts',
    sizes: ['S','M','L','XL','XXL'], colors: ['#2C3E8C','#4CAF50','#E53935','#1A1A1A'],
    price: 799, originalPrice: 1299, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #DCEDC8 0%, #AED581 100%)', emoji: '👕',
    desc: 'A timeless polo shirt crafted from premium breathable cotton. Perfect for casual outings and semi-formal occasions.'
  },
  {
    id: 'M002', name: 'Formal Dress Shirt', category: 'men', type: 'Shirts',
    sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#2C3E8C','#1A1A1A'],
    price: 1299, originalPrice: 1299, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #E3F2FD 0%, #90CAF9 100%)', emoji: '👔',
    desc: 'A crisp formal dress shirt with a slim-fit cut. Made from wrinkle-resistant cotton blend for all-day comfort.'
  },
  {
    id: 'M003', name: 'Slim Fit Chinos', category: 'men', type: 'Trousers',
    sizes: ['28','30','32','34','36'], colors: ['#795548','#9E9E9E','#1565C0'],
    price: 1499, originalPrice: 2199, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #EFEBE9 0%, #BCAAA4 100%)', emoji: '👖',
    desc: 'Modern slim-fit chinos in a versatile neutral tone. Great for both office wear and weekend outings.'
  },
  {
    id: 'M004', name: 'Denim Jeans', category: 'men', type: 'Jeans',
    sizes: ['28','30','32','34','36'], colors: ['#1565C0','#37474F','#000000'],
    price: 1899, originalPrice: 2799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #BBDEFB 0%, #5C85D6 100%)', emoji: '🩳',
    desc: 'Classic denim jeans with a straight-cut fit. Durable 12oz denim with a touch of stretch for all-day wear.'
  },
  {
    id: 'M005', name: 'Linen Casual Shirt', category: 'men', type: 'Shirts',
    sizes: ['S','M','L','XL','XXL'], colors: ['#F5F0E8','#A1887F','#546E7A'],
    price: 1099, originalPrice: 1099, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%)', emoji: '👔',
    desc: 'Breathable linen shirt for warm weather. Relaxed fit with a natural texture — effortlessly stylish.'
  },
  {
    id: 'M006', name: 'Striped Polo', category: 'men', type: 'Polo Shirts',
    sizes: ['S','M','L','XL'], colors: ['#E53935','#1A1A1A','#2C3E8C'],
    price: 699, originalPrice: 999, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #FFEBEE 0%, #EF9A9A 100%)', emoji: '👕',
    desc: 'Bold striped polo with a contrast collar. Crafted from soft pique cotton for a sporty-yet-polished look.'
  },
  {
    id: 'M007', name: 'Formal Trousers', category: 'men', type: 'Trousers',
    sizes: ['28','30','32','34','36'], colors: ['#1A1A1A','#424242','#37474F'],
    price: 1699, originalPrice: 1699, isNew: false, isSale: false,
    bg: 'linear-gradient(135deg, #ECEFF1 0%, #90A4AE 100%)', emoji: '👖',
    desc: 'Sharply tailored formal trousers with a mid-rise cut. Pairs perfectly with any formal shirt or blazer.'
  },
  {
    id: 'M008', name: 'Graphic Print Tee', category: 'men', type: 'T-Shirts',
    sizes: ['S','M','L','XL','XXL'], colors: ['#FFFFFF','#1A1A1A','#E53935'],
    price: 499, originalPrice: 799, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #F3E5F5 0%, #CE93D8 100%)', emoji: '👕',
    desc: 'Relaxed graphic tee with a bold chest print. Made from 100% soft combed cotton.'
  },
  {
    id: 'M009', name: 'Oxford Button-Down', category: 'men', type: 'Shirts',
    sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#2196F3','#F5A623'],
    price: 1199, originalPrice: 1199, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 100%)', emoji: '👔',
    desc: 'A wardrobe essential — the Oxford button-down shirt. Versatile enough to dress up or dress down.'
  },

  // ── WOMEN ──
  {
    id: 'W001', name: 'Floral Wrap Top', category: 'women', type: 'Tops',
    sizes: ['XS','S','M','L','XL'], colors: ['#E91E63','#9C27B0','#FF9800'],
    price: 799, originalPrice: 1199, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #FCE4EC 0%, #F48FB1 100%)', emoji: '👚',
    desc: 'A dreamy floral wrap top that transitions effortlessly from day to evening wear.'
  },
  {
    id: 'W002', name: 'Classic Straight Kurta', category: 'women', type: 'Kurtas',
    sizes: ['XS','S','M','L','XL','XXL'], colors: ['#FFFFFF','#E91E63','#2196F3','#4CAF50'],
    price: 999, originalPrice: 1499, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #E8EAF6 0%, #9FA8DA 100%)', emoji: '👗',
    desc: 'A classic straight-cut kurta in vibrant colours. Soft cotton fabric with delicate embroidery at the hem.'
  },
  {
    id: 'W003', name: 'A-Line Midi Dress', category: 'women', type: 'Dresses',
    sizes: ['XS','S','M','L'], colors: ['#E91E63','#9C27B0','#3F51B5'],
    price: 1599, originalPrice: 2299, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #F3E5F5 0%, #BA68C8 100%)', emoji: '👗',
    desc: 'A flattering A-line midi dress with a cinched waist. Great for brunches, events, and casual office days.'
  },
  {
    id: 'W004', name: 'High-Waist Leggings', category: 'women', type: 'Leggings',
    sizes: ['XS','S','M','L','XL'], colors: ['#1A1A1A','#37474F','#4A148C'],
    price: 699, originalPrice: 699, isNew: false, isSale: false,
    bg: 'linear-gradient(135deg, #EDE7F6 0%, #9575CD 100%)', emoji: '🩲',
    desc: 'High-waist leggings made from four-way stretch fabric. Ideal for yoga, gym, or everyday athleisure.'
  },
  {
    id: 'W005', name: 'Lace Trim Blouse', category: 'women', type: 'Tops',
    sizes: ['XS','S','M','L'], colors: ['#FFFFFF','#F8BBD0','#000000'],
    price: 899, originalPrice: 1299, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #FFF3E0 0%, #FFCC80 100%)', emoji: '👚',
    desc: 'Elegant lace-trim blouse with a relaxed silhouette. Pairs beautifully with trousers or a midi skirt.'
  },
  {
    id: 'W006', name: 'Wide-Leg Palazzo', category: 'women', type: 'Bottoms',
    sizes: ['S','M','L','XL','XXL'], colors: ['#F44336','#9C27B0','#1A1A1A'],
    price: 1099, originalPrice: 1099, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #FFEBEE 0%, #EF9A9A 100%)', emoji: '🩱',
    desc: 'Flowy wide-leg palazzo pants in a lightweight fabric. Breezy and comfortable for long days out.'
  },
  {
    id: 'W007', name: 'Boho Maxi Dress', category: 'women', type: 'Dresses',
    sizes: ['XS','S','M','L','XL'], colors: ['#FF9800','#E91E63','#2196F3'],
    price: 1899, originalPrice: 2799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #FFF8E1 0%, #FFCA28 100%)', emoji: '👗',
    desc: 'Boho-inspired maxi dress with an all-over print. Perfect for beach trips, festivals, and vacation looks.'
  },
  {
    id: 'W008', name: 'Striped Cotton Tee', category: 'women', type: 'T-Shirts',
    sizes: ['XS','S','M','L','XL'], colors: ['#FFFFFF','#E91E63','#1A1A1A'],
    price: 499, originalPrice: 799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #E8F5E9 0%, #66BB6A 100%)', emoji: '👕',
    desc: 'Soft Breton-striped tee in 100% organic cotton. A classic addition to any casual wardrobe.'
  },
  {
    id: 'W009', name: 'Denim A-Line Skirt', category: 'women', type: 'Skirts',
    sizes: ['XS','S','M','L'], colors: ['#1565C0','#37474F'],
    price: 1299, originalPrice: 1299, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #E3F2FD 0%, #64B5F6 100%)', emoji: '👗',
    desc: 'Timeless denim A-line skirt with button-through front. Style it with a tucked-in blouse or a graphic tee.'
  },

  // ── KIDS ──
  {
    id: 'K001', name: 'Boys Polo Tee', category: 'kids', type: 'T-Shirts',
    sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['#2196F3','#4CAF50','#E53935'],
    price: 449, originalPrice: 699, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #E3F2FD 0%, #64B5F6 100%)', emoji: '👕',
    desc: 'Comfortable polo tee for active boys. Made from soft breathable cotton with a clean collar.'
  },
  {
    id: 'K002', name: 'Girls Floral Frock', category: 'kids', type: 'Dresses',
    sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['#E91E63','#FF9800','#9C27B0'],
    price: 699, originalPrice: 999, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #FCE4EC 0%, #F48FB1 100%)', emoji: '👗',
    desc: 'A sweet floral frock with a tiered skirt. Perfect for birthdays, parties, and everyday fun.'
  },
  {
    id: 'K003', name: 'Boys Cargo Shorts', category: 'kids', type: 'Shorts',
    sizes: ['4Y','6Y','8Y','10Y','12Y'], colors: ['#795548','#546E7A','#1A1A1A'],
    price: 549, originalPrice: 799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #EFEBE9 0%, #A1887F 100%)', emoji: '🩳',
    desc: 'Multi-pocket cargo shorts for adventurous boys. Sturdy cotton twill that can handle any playground.'
  },
  {
    id: 'K004', name: 'Girls Cotton Leggings', category: 'kids', type: 'Leggings',
    sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['#E91E63','#9C27B0','#1A1A1A'],
    price: 349, originalPrice: 349, isNew: false, isSale: false,
    bg: 'linear-gradient(135deg, #F8BBD0 0%, #F06292 100%)', emoji: '🩲',
    desc: 'Super soft cotton leggings for girls. Elastic waistband for all-day comfort and easy dressing.'
  },
  {
    id: 'K005', name: 'Boys Casual Shirt', category: 'kids', type: 'Shirts',
    sizes: ['4Y','6Y','8Y','10Y','12Y'], colors: ['#2196F3','#4CAF50','#FF9800'],
    price: 599, originalPrice: 599, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #E8F5E9 0%, #81C784 100%)', emoji: '👔',
    desc: 'A cheerful casual shirt in a fun print for boys. Soft cotton with a relaxed fit.'
  },
  {
    id: 'K006', name: 'Girls Denim Dungaree', category: 'kids', type: 'Dresses',
    sizes: ['2Y','4Y','6Y','8Y'], colors: ['#1565C0','#37474F'],
    price: 899, originalPrice: 1299, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #BBDEFB 0%, #5C85D6 100%)', emoji: '👗',
    desc: 'Adorable denim dungaree with adjustable straps. Pair with a tee or blouse for a complete look.'
  },
  {
    id: 'K007', name: 'Boys Jogger Pants', category: 'kids', type: 'Bottoms',
    sizes: ['4Y','6Y','8Y','10Y','12Y'], colors: ['#1A1A1A','#607D8B','#E53935'],
    price: 499, originalPrice: 799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #ECEFF1 0%, #90A4AE 100%)', emoji: '👖',
    desc: 'Cozy fleece jogger pants for boys. Elastic waistband with drawstring for a snug fit.'
  },
  {
    id: 'K008', name: 'Girls Printed Tee', category: 'kids', type: 'T-Shirts',
    sizes: ['2Y','4Y','6Y','8Y','10Y'], colors: ['#FF9800','#E91E63','#9C27B0'],
    price: 399, originalPrice: 599, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%)', emoji: '👕',
    desc: 'Fun graphic printed tee for girls with bold, bright colours. Soft and stretchy for active play.'
  },
  {
    id: 'K009', name: 'Kids Tracksuit Set', category: 'kids', type: 'Sets',
    sizes: ['4Y','6Y','8Y','10Y','12Y'], colors: ['#2196F3','#4CAF50','#E53935'],
    price: 999, originalPrice: 1499, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #E1F5FE 0%, #4FC3F7 100%)', emoji: '🧥',
    desc: 'Matching tracksuit set with jacket and jogger pants. Cozy fleece lining keeps kids warm and active.'
  },

  // ── ACCESSORIES ──
  {
    id: 'A001', name: 'Genuine Leather Belt', category: 'accessories', type: 'Belts',
    sizes: ['28','30','32','34','36'], colors: ['#4E342E','#1A1A1A','#795548'],
    price: 699, originalPrice: 999, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #EFEBE9 0%, #8D6E63 100%)', emoji: '👜',
    desc: 'Full-grain genuine leather belt with a classic pin-buckle. Crafted to last a lifetime.'
  },
  {
    id: 'A002', name: 'Silk Printed Scarf', category: 'accessories', type: 'Scarves',
    sizes: ['One Size'], colors: ['#E91E63','#FF9800','#9C27B0','#2196F3'],
    price: 899, originalPrice: 1299, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #FCE4EC 0%, #E040FB 100%)', emoji: '🧣',
    desc: 'Luxurious silk scarf with a vibrant print. Wear it around your neck, head, or as a bag accent.'
  },
  {
    id: 'A003', name: 'Canvas Tote Bag', category: 'accessories', type: 'Bags',
    sizes: ['One Size'], colors: ['#F5A623','#1A1A1A','#FFFFFF'],
    price: 599, originalPrice: 599, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #FFF8E1 0%, #F5A623 100%)', emoji: '👜',
    desc: 'Heavy-duty canvas tote bag with double handles. Spacious enough for a full day out.'
  },
  {
    id: 'A004', name: 'Woven Headband', category: 'accessories', type: 'Hair Accessories',
    sizes: ['One Size'], colors: ['#E91E63','#FF9800','#4CAF50','#9C27B0'],
    price: 299, originalPrice: 449, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #E8F5E9 0%, #A5D6A7 100%)', emoji: '💍',
    desc: 'Handwoven fabric headband in bright seasonal colours. Keeps hair in place while looking stylish.'
  },
  {
    id: 'A005', name: 'Patterned Socks Set', category: 'accessories', type: 'Socks',
    sizes: ['Free Size'], colors: ['#1A1A1A','#2196F3','#E53935'],
    price: 349, originalPrice: 499, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #E3F2FD 0%, #90CAF9 100%)', emoji: '🧦',
    desc: 'Pack of 3 patterned cotton socks. Fun prints, soft feel, and durable elastic that holds its shape.'
  },
  {
    id: 'A006', name: 'Knit Beanie Cap', category: 'accessories', type: 'Caps',
    sizes: ['One Size'], colors: ['#1A1A1A','#795548','#2196F3'],
    price: 449, originalPrice: 449, isNew: true, isSale: false,
    bg: 'linear-gradient(135deg, #ECEFF1 0%, #78909C 100%)', emoji: '🧢',
    desc: 'Warm ribbed-knit beanie made from a wool-acrylic blend. Slouchy fit for that casual cool look.'
  },
  {
    id: 'A007', name: 'Fabric Bifold Wallet', category: 'accessories', type: 'Wallets',
    sizes: ['One Size'], colors: ['#1A1A1A','#795548','#F5A623'],
    price: 499, originalPrice: 799, isNew: false, isSale: true,
    bg: 'linear-gradient(135deg, #FFF8E1 0%, #FFB300 100%)', emoji: '👛',
    desc: 'Slim bifold wallet with multiple card slots. Crafted from durable fabric with a leather trim accent.'
  },
  {
    id: 'A008', name: 'Woven Necktie', category: 'accessories', type: 'Ties',
    sizes: ['One Size'], colors: ['#1A1A1A','#2C3E8C','#B71C1C'],
    price: 599, originalPrice: 599, isNew: false, isSale: false,
    bg: 'linear-gradient(135deg, #E8EAF6 0%, #5C6BC0 100%)', emoji: '👔',
    desc: 'Classic woven silk-blend necktie with a subtle pattern. A refined finishing touch for formal looks.'
  },
  {
    id: 'A009', name: 'Linen Pocket Square', category: 'accessories', type: 'Pocket Squares',
    sizes: ['One Size'], colors: ['#FFFFFF','#F5A623','#E91E63','#2196F3'],
    price: 249, originalPrice: 399, isNew: true, isSale: true,
    bg: 'linear-gradient(135deg, #F3E5F5 0%, #CE93D8 100%)', emoji: '🎀',
    desc: 'Crisp linen pocket square with a hand-rolled edge. Elevates any suit jacket or blazer instantly.'
  }
];
