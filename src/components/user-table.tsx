"use client";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import {
  Avatar,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { memo, useMemo } from "react";

import type { User } from "@/lib/types";

function UserTableComponent({ users }: { users: User[] }) {
  const rows = useMemo(
    () =>
      users.map((user) => ({
        ...user,
        name: `${user.firstName} ${user.lastName}`,
      })),
    [users],
  );

  return (
    <TableContainer component={Paper} sx={{ border: "1px solid", borderColor: "divider" }}>
      <Table sx={{ minWidth: 760 }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Company</TableCell>
            <TableCell align="right">View</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((user) => (
            <TableRow key={user.id} hover>
              <TableCell>
                <Avatar src={user.image} sx={{ display: "inline-flex", mr: 1.5, verticalAlign: "middle" }}>
                  {user.firstName[0]}
                </Avatar>
                <Typography component="span" fontWeight={700}>
                  {user.name}
                </Typography>
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell sx={{ textTransform: "capitalize" }}>{user.gender}</TableCell>
              <TableCell>{user.phone}</TableCell>
              <TableCell>{user.company?.name}</TableCell>
              <TableCell align="right">
                <Tooltip title="Open user">
                  <IconButton
                    LinkComponent={Link}
                    href={`/dashboard/users/${user.id}`}
                    aria-label={`Open ${user.name}`}
                  >
                    <VisibilityOutlinedIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export const UserTable = memo(UserTableComponent);
