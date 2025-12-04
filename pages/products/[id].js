import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/router";
import API from "../../lib/api";
import { Paper, Typography, Box, Button, CircularProgress, Grid, CardMedia } from "@mui/material";
import Link from "next/link";

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    API.get(`/products/${id}`).then(res => {
      setProduct(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  return (
    <Layout>
      <Paper sx={{ p:2 }}>
        <Box mb={2}>
          <Link href="/products"><a><Button variant="outlined">Back to Products</Button></a></Link>
        </Box>
        {loading ? <CircularProgress /> : product ? (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Box display="flex" gap={1} flexDirection="column">
                {product.images && product.images.map((img, idx) => (
                  <CardMedia key={idx} component="img" image={img} alt={product.title} sx={{ maxHeight: 300, objectFit: "contain" }} />
                ))}
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h5">{product.title}</Typography>
              <Typography variant="h6">₹ {product.price}</Typography>
              <Typography>Rating: {product.rating} ★</Typography>
              <Typography mt={2}>{product.description}</Typography>
              <Typography mt={2}>Category: {product.category}</Typography>
              <Typography mt={1}>Brand: {product.brand}</Typography>
            </Grid>
          </Grid>
        ) : <Typography>No product data</Typography>}
      </Paper>
    </Layout>
  );
}
