import { categoriesImages } from "../constants/images";
import { CategoryResponse } from "../types/category.types";


export interface CategoryItem {
  name: string;

  image?: React.FC<React.SVGProps<SVGSVGElement>>;
}

export const mergeCategoriesWithImages = (
  categories: CategoryResponse
): CategoryItem[] => {
  return categories.categories.map((cat) => ({
    name: cat.name,
    image: categoriesImages[cat.slug] ,
  }));
};
