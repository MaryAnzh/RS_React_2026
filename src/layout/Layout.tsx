import { Outlet } from '@tanstack/react-router';
import { Header, Footer } from './components';
import * as Style from './styled';

export function Layout() {
  return (
    <Style.LayoutWrap>
      <Header />
      <Style.Main>
        <Outlet />
      </Style.Main>
      <Footer />
    </Style.LayoutWrap>
  );
}
