import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Tooltip from '@mui/material/Tooltip';
import Nav from 'react-bootstrap/Nav';

function Header() {
  return (
    <div >
    <Box sx={{ flexGrow: 1, }}>
      <AppBar position="static" sx={{backgroundColor: '#233981ff'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            rbuild
          </Typography>
          <Tooltip title="This shows tha about section"> <Nav.Link href="#link"className='text-light'>About Us</Nav.Link></Tooltip>

        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Header
