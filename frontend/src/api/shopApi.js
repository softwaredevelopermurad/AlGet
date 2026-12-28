import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const shopApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api', credentials: 'include' }),
  tagTypes: ['Product', 'Category', 'Cart', 'Order'],
  endpoints: (b) => {
    const get = (url, tag) => b.query({ query: url, providesTags: tag ? [tag] : [] });
    const send = (method, url, tags = []) =>
      b.mutation({ query: (body) => ({ url: url(body), method, body: method === 'DELETE' ? undefined : body }), invalidatesTags: tags });
    return {
      me: get(() => '/auth/me'),
      login: send('POST', () => '/auth/login'),
      register: send('POST', () => '/auth/register'),
      logout: send('POST', () => '/auth/logout'),
      getProducts: get((qs) => `/products?${qs}`, 'Product'),
      getProduct: get((id) => `/products/${id}`, 'Product'),
      saveProduct: b.mutation({
        query: ({ id, body }) => ({ url: id ? `/products/${id}` : '/products', method: id ? 'PUT' : 'POST', body }),
        invalidatesTags: ['Product', 'Cart'],
      }),
      deleteProduct: send('DELETE', (id) => `/products/${id}`, ['Product', 'Cart']),
      getCategories: get(() => '/categories', 'Category'),
      addCategory: send('POST', () => '/categories', ['Category']),
      deleteCategory: send('DELETE', (id) => `/categories/${id}`, ['Category']),
      getCart: get(() => '/cart', 'Cart'),
      setCartItem: send('POST', () => '/cart', ['Cart']),
      removeCartItem: send('DELETE', (id) => `/cart/${id}`, ['Cart']),
      createOrder: send('POST', () => '/orders', ['Cart', 'Order', 'Product']),
      getMyOrders: get(() => '/orders/my', 'Order'),
      getAllOrders: get(() => '/orders', 'Order'),
      setOrderStatus: b.mutation({
        query: ({ id, status }) => ({ url: `/orders/${id}/status`, method: 'PUT', body: { status } }),
        invalidatesTags: ['Order', 'Product'],
      }),
    };
  },
});

export const {
  useMeQuery, useLoginMutation, useRegisterMutation, useLogoutMutation,
  useGetProductsQuery, useGetProductQuery, useSaveProductMutation, useDeleteProductMutation,
  useGetCategoriesQuery, useAddCategoryMutation, useDeleteCategoryMutation,
  useGetCartQuery, useSetCartItemMutation, useRemoveCartItemMutation,
  useCreateOrderMutation, useGetMyOrdersQuery, useGetAllOrdersQuery, useSetOrderStatusMutation,
} = shopApi;