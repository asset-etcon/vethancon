import { products } from "./products";

const industryData = [
  {
    "title": "Banking",
    "products": [
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      }
    ]
  },
  {
    "title": "Oil & Gas",
    "products": [
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      },
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      }
    ]
  },
  {
    "title": "Manufacturing",
    "products": [
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      }
    ]
  },
  {
    "title": "Food & Beverages",
    "products": [
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      }
    ]
  },
  {
    "title": "Healthcare",
    "products": [
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "Watchdog112",
        "href": "/products/watchdog112"
      }
    ]
  },
  {
    "title": "Power",
    "products": [
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      },
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      }
    ]
  },
  {
    "title": "Construction",
    "products": [
      {
        "name": "Anyworks365",
        "href": "/products/anyworks365"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      }
    ]
  },
  {
    "title": "Retail",
    "products": [
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      }
    ]
  },
  {
    "title": "Hospitality",
    "products": [
      {
        "name": "Faaji247",
        "href": "/products/faaji247"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "Anyworks365",
        "href": "/products/anyworks365"
      }
    ]
  },
  {
    "title": "Logistics",
    "products": [
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "Watchdog112",
        "href": "/products/watchdog112"
      }
    ]
  },
  {
    "title": "Government",
    "products": [
      {
        "name": "Watchdog112",
        "href": "/products/watchdog112"
      },
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      }
    ]
  },
  {
    "title": "Agriculture",
    "products": [
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      },
      {
        "name": "OCHUKO",
        "href": "/products/ochuko"
      },
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      }
    ]
  },
  {
    "title": "Engineering",
    "products": [
      {
        "name": "a-matrix",
        "href": "/products/a-matrix"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "Anyworks365",
        "href": "/products/anyworks365"
      }
    ]
  },
  {
    "title": "SMEs",
    "products": [
      {
        "name": "V1",
        "href": "/products/v1"
      },
      {
        "name": "V-Inveztor",
        "href": "/products/v-inveztor"
      },
      {
        "name": "Anyworks365",
        "href": "/products/anyworks365"
      }
    ]
  },
  {
    "title": "Entertainment",
    "products": [
      {
        "name": "Faaji247",
        "href": "/products/faaji247"
      },
      {
        "name": "V1",
        "href": "/products/v1"
      }
    ]
  }
];

export const industries = industryData.map(industry => ({ ...industry, products: industry.products.map(item => { const product = products.find(product => `/products/${product.slug}` === item.href); return { ...item, href: product?.url ?? "#", name: product?.status === "Coming Soon" ? `${item.name} (Coming Soon)` : item.name }; }) }));
