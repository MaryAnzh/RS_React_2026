import { Icon } from '~components';
import { SearchBar } from '~layout';
import { APP_TITLE } from '~constants';

import './styles/app.css';
import * as S from './styled';

export function App() {
  return (
    <S.AppWrap>
      <S.AppHeading as="h1" view="heading-md">
        <span>
          <Icon iconName="logo" width={100} />
        </span>
        {APP_TITLE}
      </S.AppHeading>
      <SearchBar onSearch={() => {}} />
    </S.AppWrap>
  );
}
