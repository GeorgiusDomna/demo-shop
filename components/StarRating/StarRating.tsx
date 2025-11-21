
interface StarRatingProps {
    rating: number;
    size?: number;
    className?: string;
}

export const StarRating: React.FC<StarRatingProps> = ({
    rating,
    size = 20,
    className,
}) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const stars = [];
    const starPath = "M50 15 L61.8 35.1 L84.5 39.1 L68.2 57.3 L72.6 80 L50 69 L27.4 80 L31.8 57.3 L15.5 39.1 L38.2 35.1 Z";

    for (let i = 0; i < fullStars; i++) {
        stars.push(
        <svg
            key={`full-${i}`}
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="currentColor"
            className="text-yellow-400"
        >
            <path d={starPath} />
        </svg>
        );
    }

    if (hasHalfStar) {
        stars.push(
        <svg
            key="half"
            width={size}
            height={size}
            viewBox="0 0 100 100"
            className="text-yellow-400"
        >
            <defs>
            <linearGradient id="half-grad">
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" stopOpacity="1" />
            </linearGradient>
            </defs>
            <path
            d={starPath}
            fill="url(#half-grad)"
            stroke="currentColor"
            strokeWidth="5"
            />
        </svg>
        );
    }

    for (let i = 0; i < emptyStars; i++) {
        stars.push(
        <svg
            key={`empty-${i}`}
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            className="text-gray-300"
        >
            <path d={starPath} strokeWidth="5" />
        </svg>
        );
    }

    return (
        <div 
            title={rating.toString()}
            className={`flex items-center w-fit gap-1 ${className}`}
        >
            {stars}
        </div>
    );
};
