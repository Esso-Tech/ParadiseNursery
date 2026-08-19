import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plantCategories = [
  {
    category: 'Air-Purifying Plants',
    tagline: 'Quiet workers that scrub your air while you sleep.',
    icon: '🌿',
    plants: [
      {
        name: 'Snake Plant',
        description: 'Upright, sculptural leaves that tolerate low light and neglect.',
        cost: 18.00,
        icon: '🌱',
      },
      {
        name: 'Peace Lily',
        description: 'Glossy leaves and white blooms; tells you when it needs water.',
        cost: 22.00,
        icon: '🌸',
      },
      {
        name: 'Areca Palm',
        description: 'Feathery fronds that bring a breezy, tropical feel indoors.',
        cost: 32.00,
        icon: '🌴',
      },
      {
        name: 'Spider Plant',
        description: 'Fast-growing arching leaves, easy to propagate for friends.',
        cost: 15.00,
        icon: '🕸️',
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    tagline: 'Brush a leaf and the whole room changes.',
    icon: '🌺',
    plants: [
      {
        name: 'Rosemary',
        description: 'Piney, resinous scent — happiest on a sunny kitchen sill.',
        cost: 12.00,
        icon: '🌿',
      },
      {
        name: 'Lavender',
        description: 'Silvery stems and calming purple spikes for a restful room.',
        cost: 16.00,
        icon: '💜',
      },
      {
        name: 'Jasmine',
        description: 'Climbing vine with intensely fragrant evening blooms.',
        cost: 20.00,
        icon: '🤍',
      },
      {
        name: 'Lemon Balm',
        description: 'Citrusy, crushable leaves great for tea and fresh air.',
        cost: 11.00,
        icon: '🍋',
      },
    ],
  },
  {
    category: 'Medicinal Plants',
    tagline: 'Practical greenery with a job to do.',
    icon: '🌵',
    plants: [
      {
        name: 'Aloe Vera',
        description: 'Gel-filled leaves for sunburns and scrapes; barely needs water.',
        cost: 14.00,
        icon: '🌵',
      },
      {
        name: 'Echinacea',
        description: 'Cheerful coneflowers traditionally used to support immunity.',
        cost: 17.00,
        icon: '🌼',
      },
      {
        name: 'Peppermint',
        description: 'Vigorous, cooling leaves for tea and settling stomachs.',
        cost: 13.00,
        icon: '🌱',
      },
      {
        name: 'Calendula',
        description: 'Bright marigold blooms used in salves and skin balms.',
        cost: 12.50,
        icon: '🟠',
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant, category) => {
    dispatch(
      addItem({
        name: plant.name,
        image: plant.icon,
        cost: plant.cost,
        category,
      })
    );
  };

  return (
    <div className="product-list">
      <div className="product-list__intro">
        <span className="eyebrow">The Collection</span>
        <h1 className="product-list__heading">Find your next houseplant</h1>
        <p className="product-list__subheading">
          Every plant ships in living soil, ready to settle into its new home.
        </p>
      </div>

      {plantCategories.map((cat) => (
        <section className="category" key={cat.category}>
          <div className="category__header">
            <span className="category__icon" aria-hidden="true">{cat.icon}</span>
            <div>
              <h2 className="category__title">{cat.category}</h2>
              <p className="category__tagline">{cat.tagline}</p>
            </div>
          </div>

          <div className="plant-grid">
            {cat.plants.map((plant) => (
              <article className="plant-card" key={plant.name}>
                <div className="plant-card__pot">
                  <span className="plant-card__badge" aria-hidden="true">{plant.icon}</span>
                </div>
                <div className="plant-card__body">
                  <h3 className="plant-card__name">{plant.name}</h3>
                  <p className="plant-card__description">{plant.description}</p>
                  <div className="plant-card__footer">
                    <span className="plant-card__cost">${plant.cost.toFixed(2)}</span>
                    <button
                      className={`btn btn--add ${isInCart(plant.name) ? 'btn--added' : ''}`}
                      onClick={() => handleAddToCart(plant, cat.category)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'In Cart ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
