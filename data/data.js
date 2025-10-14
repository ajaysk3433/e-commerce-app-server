const trendingProducts = () => {
    return (
        [{
            id: 1,
            name: "Amora Heart Studs",
            price: 149,
            quantity: 1,
            image: "https://smartpos.amazon.in/images/64954/ac6b5585_1758889395513.png"
        },
            {
                id: 2,
                name: "Aurelia Bloom Earrings",
                price: 149,
                quantity: 1,
                image: "https://smartpos.amazon.in/images/64954/42e4b274_1758889036948.png"
            },
            {
                id: 3,
                name: "Aurelia Bracelet",
                price: 349,
                quantity: 1,
                image: "https://smartpos.amazon.in/images/64954/928a0036_1758792544726.png"
            },
            {
                id: 4,
                name: "Aureva Wave Studs",
                price: 149,
                quantity: 1,
                image: "https://smartpos.amazon.in/images/64954/181752b5_1758889460411.png"
            }]
    )
}

const newArrival = () =>{
    return ([{
            id: 5,
            name: "BlushBloom Traditional Earrings",
            price: 249,
            quantity: 1,
            image: "https://m.media-amazon.com/images/X/bxt1/M/cbxt1R1XDIv8qQR._SL1920_QL80_FMwebp_.jpg"
        },
            {
                id: 6,
                name: "Butterfly Charm Bracelet",
                price: 249,
                quantity: 1,
                image: "https://m.media-amazon.com/images/X/bxt1/M/nbxt1R5QlkhhijV._SL1920_QL80_FMwebp_.jpg"
            },
            {
                id: 7,
                name: "Butterfly Necklace",
                price: 299,
                quantity: 1,
                image:  "https://smartpos.amazon.in/images/64954/57860e91_1758628691250.jpg"
            },
            {
                id: 8,
                name: "Cartier Bracelet",
                price: 249,
                quantity: 1,
                image: "https://smartpos.amazon.in/images/64954/e762e5d9_1758792978319.jpg"
            }]

    )
}

const carousel = () => {
    return (
        [{
            id: 1,
            image: "https://m.media-amazon.com/images/X/bxt1/M/9bxt1hzn43rJGS7._QL85_FMwebp_.png"
        },
        {
            id: 2,
            image: "https://m.media-amazon.com/images/X/bxt1/M/Cbxt1BAq8rGWhmI._QL85_FMwebp_.png"
        },


        ]
    )
}

const categories = () => {
    return ([
        {
            id: 1,
            name: "Bangles & Bracelets",
            image: "https://m.media-amazon.com/images/X/bxt1/M/4bxt1hfl117Hpoa._SL720_QL95_FMwebp_.jpg"
        },
        {
            id: 2,
            name: "Earrings",
            image: "https://smartpos.amazon.in/images/64954/80adf4f7_1759225323402.jpg"
        },
        {
            id: 3,
            name: "Necklace",
            image: "https://smartpos.amazon.in/images/64954/fedf1f9d_1758888260079.png"
        },
        {
            id: 3,
            name: "Traditional",
            image: "https://m.media-amazon.com/images/X/bxt1/M/Ybxt1xvA5QQkzZA._SL720_QL95_FMwebp_.png"
        }
    ])
}

const allProduct = () => {
    return ([{
                id: 1,
                name: "Amora Heart Studs",
                price: 149,
                quantity: 1,
                category: "Studs",
                image: "https://smartpos.amazon.in/images/64954/ac6b5585_1758889395513.png"
            },
            {
                id: 2,
                name: "Aurelia Bloom Earrings",
                price: 149,
                quantity: 1,
                category: "Earrings",
                image: "https://smartpos.amazon.in/images/64954/42e4b274_1758889036948.png"
            },
            {
                id: 3,
                name: "Aurelia Bracelet",
                price: 349,
                quantity: 1,
                category: "Bracelet",
                image: "https://smartpos.amazon.in/images/64954/928a0036_1758792544726.png"
            },
            {
                id: 4,
                name: "Aureva Wave Studs",
                price: 149,
                quantity: 1,
                category: "Studs",
                image: "https://smartpos.amazon.in/images/64954/181752b5_1758889460411.png"
            },
            {
                id: 5,
                name: "BlushBloom Traditional Earrings",
                price: 249,
                quantity: 1,
                category: "Earrings",
                image: "https://m.media-amazon.com/images/X/bxt1/M/cbxt1R1XDIv8qQR._SL1920_QL80_FMwebp_.jpg"
            },
            {
                id: 6,
                name: "Butterfly Charm Bracelet",
                price: 249,
                quantity: 1,
                category: "Bracelet",
                image: "https://m.media-amazon.com/images/X/bxt1/M/nbxt1R5QlkhhijV._SL1920_QL80_FMwebp_.jpg"
            },
            {
                id: 7,
                name: "Butterfly Necklace",
                price: 299,
                quantity: 1,
                category: "Necklace",
                image:  "https://smartpos.amazon.in/images/64954/57860e91_1758628691250.jpg"
            },
            {
                id: 8,
                name: "Cartier Bracelet",
                price: 249,
                quantity: 1,
                category: "Bracelet",
                image: "https://smartpos.amazon.in/images/64954/e762e5d9_1758792978319.jpg"
            }]

    )
}
module.exports = {trendingProducts, newArrival, carousel, categories, allProduct};