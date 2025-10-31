// import React, { useState, useEffect } from 'react';
// import {
//   Pagination,
//   Box,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper
// } from '@mui/material';
// import Axios from 'axios';

// const DashBoard_product = () => {
//   const [Product, setProduct] = useState([]);
//   const [page, setPage] = useState(1);
//   const recordsPerPage = 15;

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await Axios.get('http://localhost:3001/grocery'); // Replace with your actual API URL
//         setProduct(res.data); // Make sure this is the array of products
//       } catch (error) {
//         console.error('Failed to fetch products:', error);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // Calculate page count based on total records
//   const pageCount = Math.ceil(Product.length / recordsPerPage);

//   // Function to handle page change
//   const handleChange = (event, value) => {
//     setPage(value);
//   };

//   // Slice the records for the current page
//   const displayedRecords = Product.slice(
//     (page - 1) * recordsPerPage,
//     page * recordsPerPage
//   );

//   return (
//     <Box sx={{ width: '90%', margin: 'auto', textAlign: 'center', mt: 4, height: "100%" }}>
//       <Typography variant="h5" gutterBottom>
//         Product List
//       </Typography>

   
//       {Product.length > 0 ? (
//         <>
//           <TableContainer component={Paper}>
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell><strong>ID</strong></TableCell>
//                   <TableCell><strong>Name</strong></TableCell>
//                   <TableCell><strong>Price ($)</strong></TableCell>
//                   <TableCell><strong>Category</strong></TableCell>
//                   <TableCell><strong>Image</strong></TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {displayedRecords.map((record) => (
//                   <TableRow key={record.id}>
//                     <TableCell>{record.id}</TableCell>
//                     <TableCell>{record.name}</TableCell>
//                     <TableCell>{record.price}</TableCell>
//                     <TableCell>{record.category}</TableCell>
//                     <TableCell>
//                       <img src={record.image} alt={record.name} width="50" height="50" />
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           {pageCount > 1 && (
      
//               <Pagination
//                 count={pageCount}
//                 page={page}
//                 onChange={handleChange}
//                 color="primary"
//                 showFirstButton
//                 showLastButton
//                 siblingCount={1}   // Display adjacent pages in the range
//                 boundaryCount={1} 
//                 sx={{border:"2px solid red"}} // Display first and last boundary pages
//               />
         
//           )}
//         </>
//       ) : (
//         <Typography variant="body1" sx={{ mt: 2 }}>
//           No Products Found
//         </Typography>
//       )}
//     </Box>
//   );
// };

// export default DashBoard_product;

import React from 'react';
import { Pagination, Stack } from '@mui/material';

const PaginationExample = () => {
  return (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <Stack spacing={2} sx={{ textAlign: 'center' }}>
        <Pagination count={10} />
        <Pagination count={10} color="primary" />
        <Pagination count={10} color="secondary" />
        <Pagination count={10} disabled />
      </Stack>
    </div>
  );
};

export default PaginationExample;
