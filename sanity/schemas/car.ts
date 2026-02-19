export default {
    name: 'car',
    title: 'Car Listing',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Car Name',
            type: 'string',
        },
        {
            name: 'price',
            title: 'Price',
            type: 'string',
        },
        {
            name: 'image',
            title: 'Main Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'mileage',
            title: 'Mileage',
            type: 'string',
        },
        {
            name: 'fuel',
            title: 'Fuel Type',
            type: 'string',
        },
        {
            name: 'transmission',
            title: 'Transmission',
            type: 'string',
        },
        {
            name: 'isFeatured',
            title: 'Mark as Featured',
            type: 'boolean',
        },
    ],
}
