import React from 'react';
import { useEffect,useState } from 'react';
import { Pagination, Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import  Axios  from 'axios';

const Catagories = () => {
    const [Product, setProduct] = useState([]);
    const [page, setPage] = useState(1);
    const recordsPerPage = 10;
  
    // Fetch API data
    const FetchProducts = async () => {
      try {
        const result = await Axios.get(`http://localhost:3001/grocery`);
        setProduct(result.data);
        setPage(1);  // Reset page on data load
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
  
    useEffect(() => {
      FetchProducts();
    }, []);
  
    const pageCount = Math.ceil(Product.length / recordsPerPage);
  
    const handleChange = (event, value) => {
      setPage(value);
    };
  
    const displayedRecords = Product.slice(
      (page - 1) * recordsPerPage,
      page * recordsPerPage
    );
  return (
    <>
          <Box sx={{ width: '90%', margin: 'auto', textAlign: 'center', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Catagories
      </Typography>

      {Product.length > 0 ? (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Price ($)</strong></TableCell>
                  <TableCell><strong>Category</strong></TableCell>
                  <TableCell><strong>Image</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>{record.id}</TableCell>
                    <TableCell>{record.name}</TableCell>
                    <TableCell>{record.price}</TableCell>
                    <TableCell>{record.category}</TableCell>
                    <TableCell>
                      <img src={record.image} alt={record.name} width="50" height="50" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Pagination
            count={pageCount}
            page={page}
            onChange={handleChange}
            color="primary"
            showFirstButton
            showLastButton
            sx={{ mt: 2, display: 'inline-block' }}
          />
        </>
      ) : (
        <Typography variant="body1" sx={{ mt: 2 }}>No Products Found</Typography>
      )}
    </Box>
    </>
  )
}

export default Catagories
