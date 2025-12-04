import React, { useEffect, useState, useCallback } from "react";
import Layout from "../../components/Layout";
import { useProductStore } from "../../stores/useStore";
import { Grid, Card, CardMedia, CardContent, Typography, CardActions, Button, TextField, Select, MenuItem, FormControl, InputLabel, Box, CircularProgress, Pagination } from "@mui/material";
import Link from "next/link";

export default function ProductsPage() {
  const { products, total, page, limit, loading, categories, fetchProducts, fetchCategories } = useProductStore();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("");
  const [localPage, setLocalPage] = useState(page);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts({ limit, skip: localPage * limit, q: query, category: cat });
  }, [fetchProducts, localPage, limit, query, cat]);

  const handleSearch = (e) => {
    e.preventDefault();
    setLocalPage(0);
    fetchProducts({ limit, skip:0, q: query, category: cat });
  };

  const pages = Math.ceil((total || 0) / limit) || 1;

  return (
    <Layout>
      <Box mb={2} display="flex" gap={2}>
        <form onSubmit={handleSearch} style={{ flex: 1 }}>
          <TextField value={query} onChange={e=>setQuery(e.target.value)} fullWidth placeholder="Search products..." />
        </form>
        <FormControl sx={{ minWidth: 160 }}>
          <InputLabel>Category</InputLabel>
          <Select value={cat} label="Category" onChange={e=>setCat(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            {categories && categories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      {loading ? <Box display="flex" justifyContent="center" p={4}><CircularProgress /></Box> : (
        <>
          <Grid container spacing={2}>
            {products && products.map(p => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
                <Card>
                  <CardMedia component="img" height="140" image={p.thumbnail} alt={p.title} />
                  <CardContent>
                    <Typography variant="subtitle1">{p.title}</Typography>
                    <Typography>₹ {p.price}</Typography>
                    <Typography variant="caption">{p.category} • {p.rating} ★</Typography>
                  </CardContent>
                  <CardActions>
                    <Link href={`/products/${p.id}`}><a><Button size="small">View</Button></a></Link>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box display="flex" justifyContent="center" mt={2}>
            <Pagination count={pages} page={localPage+1} onChange={(e,val)=>{ setLocalPage(val-1); fetchProducts({ limit, skip: (val-1)*limit, q: query, category: cat }); }} />
          </Box>
        </>
      )}
    </Layout>
  );
}
