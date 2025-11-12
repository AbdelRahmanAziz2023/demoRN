import React from "react";
import {
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Props = {
  rating: number;
  reviews?: number;
  size?: number;
  onPressReviews?: (event: GestureResponderEvent) => void;
  reviewTextFormatter?: (reviews: number) => string;
};

export default function RatingRow({
  rating,
  reviews = 0,
  size = 14,
  onPressReviews,
  reviewTextFormatter,
}: Props) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  // Split into full, half, and empty stars
  const fullStars = Math.floor(safeRating);
  const hasHalf = safeRating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  const stars = [];

  for (let i = 0; i < fullStars; i++) {
    stars.push(
      <Text key={`full-${i}`} style={[styles.star, { fontSize: size }]}>
        ★
      </Text>
    );
  }
  if (hasHalf) {
    stars.push(
      <Text
        key={`half`}
        style={[styles.star, { fontSize: size, opacity: 0.6 }]}
      >
        ★
      </Text>
    );
  }
  for (let i = 0; i < emptyStars; i++) {
    stars.push(
      <Text key={`empty-${i}`} style={[styles.starEmpty, { fontSize: size }]}>
        ☆
      </Text>
    );
  }

  const formattedReviews =
    typeof reviewTextFormatter === "function"
      ? reviewTextFormatter(reviews)
      : `${reviews}`;

  return (
    <View
      style={styles.row}
      accessibilityRole="text"
      accessibilityLabel={`Rating ${safeRating} out of 5, ${reviews} reviews`}
    >
      {/* Rating number */}
      <Text style={[styles.ratingNumber, { fontSize: size }]}>
        {safeRating.toFixed(1)}
      </Text>

      {/* Stars */}
      <View
        style={styles.starsContainer}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`${Math.round(safeRating * 10) / 10} stars`}
      >
        {stars}
      </View>

      {/* Reviews */}
      <TouchableOpacity
        disabled={!onPressReviews}
        onPress={onPressReviews}
        accessibilityRole={onPressReviews ? "button" : "text"}
        accessibilityLabel={`${reviews} reviews`}
      >
        {reviews !== 0 ? (
          <Text
            style={[styles.reviews, { fontSize: Math.max(12, size - 2) }]}
          >{`(${formattedReviews})`}</Text>
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingNumber: {
    marginRight: 6,
    fontWeight: "600",
    color: "#111",
  },
  starsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  star: {
    marginHorizontal: 1,
    color: "#f2b01e", // gold-ish color
  },
  starEmpty: {
    marginHorizontal: 1,
    color: "#ccc",
  },
  reviews: {
    marginLeft: 6,
    color: "#555",
  },
});

// Example usage:
// <RatingRow rating={4.5} reviews={128} size={16} onPressReviews={() => console.log('open reviews')} />
