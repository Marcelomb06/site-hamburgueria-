// Dados dos produtos
const products = [
    // Hambúrgueres
    {
        id: 1,
        name: 'Classic Burger',
        category: 'hamburguer',
        description: 'Hambúrguer clássico com carne, queijo, alface e tomate',
        price: 25.90,
        icon: '🍔'
    },
    {
        id: 2,
        name: 'Bacon Burger',
        category: 'hamburguer',
        description: 'Hambúrguer com bacon crocante, queijo cheddar e molho especial',
        price: 29.90,
        icon: '🍔'
    },
    {
        id: 3,
        name: 'Double Burger',
        category: 'hamburguer',
        description: 'Dois hambúrgueres, queijo duplo e molho barbecue',
        price: 35.90,
        icon: '🍔'
    },
    {
        id: 4,
        name: 'Chicken Burger',
        category: 'hamburguer',
        description: 'Frango empanado, alface, tomate e maionese',
        price: 24.90,
        icon: '🍔'
    },
    {
        id: 5,
        name: 'Veggie Burger',
        category: 'hamburguer',
        description: 'Hambúrguer vegetariano com grão de bico e especiarias',
        price: 26.90,
        icon: '🥗'
    },
    {
        id: 6,
        name: 'Supreme Burger',
        category: 'hamburguer',
        description: 'Hambúrguer premium com queijos nobres e cogumelos',
        price: 42.90,
        icon: '🍔'
    },

    // Combos
    {
        id: 7,
        name: 'Combo Classic',
        category: 'combo',
        description: 'Classic Burger + Batata Frita + Refrigerante',
        price: 38.90,
        icon: '🍟'
    },
    {
        id: 8,
        name: 'Combo Bacon',
        category: 'combo',
        description: 'Bacon Burger + Onion Rings + Refrigerante',
        price: 42.90,
        icon: '🍟'
    },
    {
        id: 9,
        name: 'Combo Double',
        category: 'combo',
        description: 'Double Burger + Batata Frita Grande + Milkshake',
        price: 49.90,
        icon: '🍟'
    },
    {
        id: 10,
        name: 'Combo Família',
        category: 'combo',
        description: '4 Hambúrgueres + 2 Batatas Grandes + 4 Refrigerantes',
        price: 119.90,
        icon: '🍟'
    },

    // Acompanhamentos
    {
        id: 11,
        name: 'Batata Frita',
        category: 'acompanhamento',
        description: 'Batatas fritas crocantes',
        price: 12.90,
        icon: '🍟'
    },
    {
        id: 12,
        name: 'Onion Rings',
        category: 'acompanhamento',
        description: 'Anéis de cebola empanados',
        price: 14.90,
        icon: '🧅'
    },
    {
        id: 13,
        name: 'Nuggets',
        category: 'acompanhamento',
        description: '10 unidades de nuggets de frango',
        price: 16.90,
        icon: '🍗'
    },
    {
        id: 14,
        name: 'Batata Rústica',
        category: 'acompanhamento',
        description: 'Batatas rústicas com ervas',
        price: 15.90,
        icon: '🥔'
    },

    // Bebidas
    {
        id: 15,
        name: 'Refrigerante',
        category: 'bebida',
        description: 'Coca-Cola, Guaraná ou Fanta - 350ml',
        price: 6.90,
        icon: '🥤'
    },
    {
        id: 16,
        name: 'Suco Natural',
        category: 'bebida',
        description: 'Laranja, Limão ou Morango - 400ml',
        price: 8.90,
        icon: '🧃'
    },
    {
        id: 17,
        name: 'Milkshake',
        category: 'bebida',
        description: 'Chocolate, Morango ou Baunilha - 500ml',
        price: 14.90,
        icon: '🥤'
    },
    {
        id: 18,
        name: 'Água Mineral',
        category: 'bebida',
        description: 'Água mineral - 500ml',
        price: 4.90,
        icon: '💧'
    }
];
