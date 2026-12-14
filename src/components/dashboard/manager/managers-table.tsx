'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { AdminRole, AdminUser } from '@/types/admin';

interface ManagersTableProps {
  count: number;
  page: number;
  rows: AdminUser[];
  rowsPerPage: number;
  onEdit: (user: AdminUser) => void;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

function getRoleColor(role: AdminRole): 'default' | 'primary' | 'secondary' {
  if (role === 'ADMIN') {
    return 'primary';
  }

  if (role === 'MANAGER') {
    return 'secondary';
  }

  return 'default';
}

export function ManagersTable({
  count,
  onEdit,
  onPageChange,
  page,
  rows,
  rowsPerPage,
  onRowsPerPageChange,
}: ManagersTableProps): React.JSX.Element {
  return (
    <Card>
      <Box sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: '720px' }}>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>
                  <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }} variant="body2">
                    No managers found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow hover key={row.id}>
                  <TableCell>{`${row.firstName} ${row.lastName}`.trim()}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>
                    <Chip color={getRoleColor(row.role)} label={row.role} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell align="right">
                    <Button
                      onClick={() => {
                        onEdit(row);
                      }}
                      size="small"
                      variant="outlined"
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>
      <Divider />
      <TablePagination
        component="div"
        count={count}
        onPageChange={(_, nextPage) => {
          onPageChange(nextPage);
        }}
        onRowsPerPageChange={(event) => {
          onRowsPerPageChange(Number(event.target.value));
        }}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Card>
  );
}
