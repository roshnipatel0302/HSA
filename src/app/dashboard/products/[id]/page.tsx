"use client";

import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { ErrorView, LoadingView } from "@/components/status-view";
import { useProductsStore } from "@/store/products-store";

function Spec({ label, value }: { label: string; value?: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" fontWeight={700}>
        {label}
      </Typography>
      <Typography fontWeight={700}>{value || "Not available"}</Typography>
    </Box>
  );
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = useProductsStore((state) => state.selectedProduct);
  const loading = useProductsStore((state) => state.loading);
  const error = useProductsStore((state) => state.error);
  const loadProduct = useProductsStore((state) => state.loadProduct);
  const [activeImage, setActiveImage] = useState({ productId: 0, index: 0 });

  useEffect(() => {
    if (params.id) {
      void loadProduct(params.id);
    }
  }, [loadProduct, params.id]);

  const images = useMemo(
    () => (product?.images?.length ? product.images : product ? [product.thumbnail] : []),
    [product],
  );

  const handleImageSelect = useCallback((index: number) => {
    setActiveImage({ productId: product?.id ?? 0, index });
  }, [product?.id]);

  if (loading && !product) {
    return <LoadingView label="Loading product" />;
  }

  if (error) {
    return <ErrorView message={error} />;
  }

  if (!product) {
    return null;
  }

  const activeIndex =
    activeImage.productId === product.id ? Math.min(activeImage.index, images.length - 1) : 0;

  return (
    <Stack spacing={3}>
      <Box>
        <Button LinkComponent={Link} href="/dashboard/products" startIcon={<ArrowBackOutlinedIcon />}>
          Back to Products
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Box
                component="img"
                src={images[activeIndex]}
                alt={product.title}
                sx={{
                  width: "100%",
                  height: { xs: 300, md: 460 },
                  objectFit: "contain",
                  bgcolor: "#eef2f7",
                  borderRadius: 2,
                  p: 2,
                }}
              />
              <Stack direction="row" spacing={1.5} sx={{ mt: 2, overflowX: "auto", pb: 1 }}>
                {images.map((image, index) => (
                  <Button
                    key={`${image}-${index}`}
                    onClick={() => handleImageSelect(index)}
                    variant={activeIndex === index ? "contained" : "outlined"}
                    sx={{
                      width: 74,
                      height: 74,
                      minWidth: 74,
                      p: 0.5,
                      bgcolor: activeIndex === index ? "primary.main" : "background.paper",
                    }}
                    aria-label={`View image ${index + 1}`}
                  >
                    <Box
                      component="img"
                      src={image}
                      alt=""
                      sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Button>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip label={product.category} sx={{ textTransform: "capitalize" }} />
                  <Chip
                    icon={<StarRoundedIcon color="warning" />}
                    label={product.rating}
                    variant="outlined"
                  />
                </Stack>

                <Box>
                  <Typography variant="h4" fontWeight={900}>
                    {product.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1 }}>
                    {product.description}
                  </Typography>
                </Box>

                <Typography variant="h4" color="primary" fontWeight={900}>
                  ${product.price.toFixed(2)}
                </Typography>

                <Divider />

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Brand" value={product.brand} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="SKU" value={product.sku} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Stock" value={product.stock} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Availability" value={product.availabilityStatus} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Discount" value={product.discountPercentage ? `${product.discountPercentage}%` : undefined} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Minimum Order" value={product.minimumOrderQuantity} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Warranty" value={product.warrantyInformation} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Shipping" value={product.shippingInformation} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec label="Return Policy" value={product.returnPolicy} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Spec
                      label="Dimensions"
                      value={
                        product.dimensions
                          ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth}`
                          : undefined
                      }
                    />
                  </Grid>
                </Grid>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}
