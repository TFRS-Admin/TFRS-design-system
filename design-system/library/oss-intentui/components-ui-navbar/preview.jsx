import { NavbarProvider, Navbar, NavbarStart, NavbarSection, NavbarItem, NavbarSpacer } from './Component';

export default function Preview() {
  return (
    <NavbarProvider>
      <Navbar>
        <NavbarStart><span className="font-medium">Acme</span></NavbarStart>
        <NavbarSection>
          <NavbarItem isCurrent href="#">Home</NavbarItem>
          <NavbarItem href="#">Products</NavbarItem>
          <NavbarItem href="#">Pricing</NavbarItem>
        </NavbarSection>
        <NavbarSpacer />
      </Navbar>
    </NavbarProvider>
  );
}
