import React from 'react';
import {
  Nav,
  Brand,
  Logo,
  BrandText,
  BrandName,
  BrandSub,
  NavRight,
  NavBadge,
  StatusDot,
  NavAvatar,
} from '../styles';

const Navbar = () => (
  <Nav>
    <Brand>
      <Logo>🏥</Logo>
      <BrandText>
        <BrandName>MediCare Pro</BrandName>
        <BrandSub>Appointment System</BrandSub>
      </BrandText>
    </Brand>
    <NavRight>
      <NavBadge>
        <StatusDot />
        System Online
      </NavBadge>
      <NavAvatar title="Admin">👤</NavAvatar>
    </NavRight>
  </Nav>
);

export default Navbar;
