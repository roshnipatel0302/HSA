"use client";

import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";

import { ProductCard } from "@/components/product-card";
import { ErrorView, LoadingView } from "@/components/status-view";
import { useProductsStore } from "@/store/products-store";

export default function ProductsPage() {
  const products = useProductsStore((state) => state.products);
  const categories = useProductsStore((state) => state.categories);
  const total = useProductsStore((state) => state.total);
  const loading = useProductsStore((state) => state.loading);
  const error = useProductsStore((state) => state.error);
  const loadProducts = useProductsStore((state) => state.loadProducts);
  const loadCategories = useProductsStore((state) => state.loadCategories);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchValue, setSearchValue] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const skip = useMemo(() => page * rowsPerPage, [page, rowsPerPage]);

  useEffect(() => {
    void loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    void loadProducts({ limit: rowsPerPage, skip, query, category });
  }, [category, loadProducts, query, rowsPerPage, skip]);

  const handleSearch = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPage(0);
      setCategory(""); // Clear category when performing a global search
      setQuery(searchValue.trim());
    },
    [searchValue],
  );

  const handleCategoryChange = useCallback((event: SelectChangeEvent) => {
    setCategory(event.target.value);
    setSearchValue(""); // Clear search input
    setQuery(""); // Clear query when a category is selected
    setPage(0);
  }, []);

  const handlePageChange = useCallback((_: unknown, nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleRowsPerPageChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  }, []);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={900}>
          Products
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {total.toLocaleString()} records from DummyJSON
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Stack
            component="form"
            onSubmit={handleSearch}
            direction={{ xs: "column", md: "row" }}
            spacing={2}
          >
            <TextField
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search products"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl sx={{ minWidth: { xs: "100%", md: 240 } }}>
              <InputLabel id="category-filter-label">Category</InputLabel>
              <Select
                labelId="category-filter-label"
                label="Category"
                value={category}
                onChange={handleCategoryChange}
              >
                <MenuItem value="">All categories</MenuItem>
                {categories.map((item) => (
                  <MenuItem key={item.slug} value={item.slug}>
                    {item.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button type="submit" variant="contained" sx={{ minWidth: 120 }}>
              Search
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {error ? <ErrorView message={error} /> : null}
      
      {loading && products.length === 0 ? (
        <LoadingView label="Loading products" />
      ) : (
        <Box 
          sx={{ 
            opacity: loading ? 0.5 : 1, 
            transition: "opacity 0.2s",
            pointerEvents: loading ? "none" : "auto" 
          }}
        >
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[8, 10, 20]}
      />
    </Stack>
  );
}
