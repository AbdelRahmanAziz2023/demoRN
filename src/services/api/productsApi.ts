import { CategoryResponse } from "@/src/types/category.types";
import { Product, ProductResponse } from "@/src/types/products.types";
import { baseApi } from "./baseApi";

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductResponse, number>({
      query: (limit) => `products?limit=${limit}`,
      providesTags: ["Product"],
      keepUnusedDataFor:0,
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `products/${id}`,
      providesTags(result, error, arg, meta) {
        return [{ type: "Product", id: arg }];
      },
      keepUnusedDataFor:0,
    }),
    addProduct: builder.mutation<Product, Product>({
      query: (product) => ({
        url: "products/add",
        method: "POST",
        body: product,
      }),
      invalidatesTags: ["Product"],
    }),
    updateProduct: builder.mutation<Product, Product>({
      query: (product) => ({
        url: `products/${product.id}`,
        method: "PUT",
        body: product,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
    getAllProductsCategories: builder.query<CategoryResponse, void>({
      query: () => "products/categories",
      providesTags: ["Product"],
    }),
    getProductsByCategory: builder.query<ProductResponse, string>({
      query: (category) => `products/category/${encodeURIComponent(category)}`,
      providesTags: ["Product"],
    }),
    searchProducts: builder.query<ProductResponse, string>({
      query: (query) => `products/search?q=${query}`,
    })
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetAllProductsCategoriesQuery,
  useGetProductsByCategoryQuery,
  useSearchProductsQuery
} = productsApi;
