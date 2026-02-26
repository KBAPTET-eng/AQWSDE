import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/todoSlice';
import { ToggleButtonGroup, ToggleButton, Box, Typography, Chip } from '@mui/material';
import {
  AllInbox as AllIcon,
  RadioButtonUnchecked as ActiveIcon,
  CheckCircle as CompletedIcon
} from '@mui/icons-material';

const FilterButtons = () => {
  const dispatch = useDispatch();
  const { filter } = useSelector(state => state.todos);

  const handleFilterChange = (event, newFilter) => {
    if (newFilter !== null) {
      dispatch(setFilter(newFilter));
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography variant="h6" component="h2">
          Фильтры
        </Typography>
      </Box>
      
      <ToggleButtonGroup
        value={filter}
        onChange={handleFilterChange}
        exclusive
        fullWidth
        color="primary"
      >
        <ToggleButton value="all" sx={{ py: 1.5 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <AllIcon fontSize="small" />
            <Typography variant="body2">Все</Typography>
          </Box>
        </ToggleButton>
        
        <ToggleButton value="active" sx={{ py: 1.5 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <ActiveIcon fontSize="small" />
            <Typography variant="body2">Активные</Typography>
          </Box>
        </ToggleButton>
        
        <ToggleButton value="completed" sx={{ py: 1.5 }}>
          <Box display="flex" alignItems="center" gap={1}>
            <CompletedIcon fontSize="small" />
            <Typography variant="body2">Выполненные</Typography>
          </Box>
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};

export default FilterButtons;