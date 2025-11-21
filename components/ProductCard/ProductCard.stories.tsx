import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductCard } from "./ProductCard";

const images = [
  "./public/defaultProduct/1.webp",
  "./public/defaultProduct/2.webp",
  "./public/defaultProduct/3.webp",
];

const meta: Meta<typeof ProductCard> = {
  title: "Компоненты/ProductCard",
  component: ProductCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: 320, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    id: 1,
    title: "Apple Watch",
    price: 399.99,
    discountPercentage: 0,
    rating: 4.2,
    stock: 12,
    images
  }
};

export default meta;
type Story = StoryObj<typeof ProductCard>;


export const Default: Story = {};

export const Discounted: Story = {
  args: {
    discountPercentage: 25,
  },
};

export const OutOfStock: Story = {
  args: {
    discountPercentage: 25,
    stock: 0
  },
};