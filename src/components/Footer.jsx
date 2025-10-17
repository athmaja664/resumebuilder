import React from 'react';
import { Box, Container, Grid, Typography, IconButton } from '@mui/material';
import { styled } from '@mui/system';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FavoriteIcon from '@mui/icons-material/Favorite';

// Styled components
const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#233981ff',
  color: 'white',
  padding: '40px 0 20px',
  marginTop: 'auto',
}));

const FooterSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3),
}));

const SocialIconButton = styled(IconButton)(({ theme }) => ({
  color: 'white',
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  marginRight: theme.spacing(1),
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
}));

function Footer() {
  return (
    <FooterContainer>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Contact Information */}
          <Grid item xs={12} md={12}>
            <FooterSection sx={{ textAlign: "center" ,marginLeft:'420px'}}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold'  }}>
                Contact Us
              </Typography>
              <Typography variant="body1" gutterBottom>
                rbuilder@gmail.com
              </Typography>
              <Typography variant="body1">
                9898989898
              </Typography>
            </FooterSection>
          </Grid>
          
          {/* Social Media Links */}
          <Grid item xs={12} md={12}>
            <FooterSection sx={{ textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Connect with Us
              </Typography>
              <Box>
                <SocialIconButton aria-label="WhatsApp">
                  <WhatsAppIcon />
                </SocialIconButton>
                <SocialIconButton aria-label="Instagram">
                  <InstagramIcon />
                </SocialIconButton>
                <SocialIconButton aria-label="LinkedIn">
                  <LinkedInIcon />
                </SocialIconButton>
              </Box>
            </FooterSection>
          </Grid>
        </Grid>
        
        {/* Copyright and Build Info */}
        <Box 
          sx={{ 
            borderTop: '1px solid rgba(255, 255, 255, 0.2)', 
            paddingTop: 2, 
            marginTop: 2,
            textAlign: 'center'
          }}
        >
          <Typography variant="body2">
            Designed & built with <FavoriteIcon sx={{ fontSize: 16, color: 'red', verticalAlign: 'middle', mx: 0.5 }} /> using React
          </Typography>
        </Box>
      </Container>
    </FooterContainer>
  );
}

export default Footer;
