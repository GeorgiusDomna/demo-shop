import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StarRating } from "./StarRating";

const meta: Meta<typeof StarRating> = {
  title: "Компоненты/StarRating",
  component: StarRating,
  tags: ["autodocs"],
  args: {
    rating: 4.2,
    size: 24,
  },
};

export default meta;

type Story = StoryObj<typeof StarRating>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    rating: 3.5,
    size: 16,
  },
};

export const Large: Story = {
  args: {
    rating: 4.8,
    size: 40,
  },
};

export const LowRating: Story = {
  args: {
    rating: 1.3,
  },
};

export const FullFiveStars: Story = {
  args: {
    rating: 5,
  },
};

export const ZeroStars: Story = {
  args: {
    rating: 0,
  },
};