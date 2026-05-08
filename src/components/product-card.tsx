"use client";

import StarRoundedIcon from "@mui/icons-material/StarRounded";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { memo } from "react";

import type { Product } from "@/lib/types";

function ProductCardComponent({ product }: { product: Product }) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={product.thumbnail}
        alt={product.title}
        sx={{ bgcolor: "#eef2f7", objectFit: "contain", p: 2 }}
      />
      <CardContent sx={{ flex: 1 }}>
        <Stack direction="row" spacing={1} justifyContent="space-between" alignItems="flex-start">
          <Chip size="small" label={product.category} sx={{ textTransform: "capitalize" }} />
          <Stack direction="row" spacing={0.5} alignItems="center">
            <StarRoundedIcon color="warning" fontSize="small" />
            <Typography variant="body2" fontWeight={700}>
              {product.rating}
            </Typography>
          </Stack>
        </Stack>

        <Typography variant="h6" sx={{ mt: 2, fontWeight: 800, lineHeight: 1.25 }}>
          {product.title}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }} noWrap>
          {product.description}
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" color="primary" fontWeight={900}>
            ${product.price.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          LinkComponent={Link}
          href={`/dashboard/products/${product.id}`}
          startIcon={<VisibilityOutlinedIcon />}
        >
          View Product
        </Button>
      </CardActions>
    </Card>
  );
}

export const ProductCard = memo(ProductCardComponent);
