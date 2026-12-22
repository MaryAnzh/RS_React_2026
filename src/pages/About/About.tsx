import { Icon, Typography } from '~components';
import { ABOUT } from '~constants';

import { ABOUT_1, ABOUT_2, LINK_TO_RS } from './constants';
import * as Style from './styled';

const details = [
  ['Location', 'Minsk, Belarus'],
  ['Email', 'maryang@mail.ru'],
  ['Discord', '@maryanzh'],
  ['GitHub', 'maryanzh'],
];

export function AboutPage() {
  return (
    <Style.AboutWrap>
      <Typography as="h2" view="heading-md">
        {ABOUT}
      </Typography>
      <Style.AboutContent>
        <Style.AuthorInfo>
          <Typography as="h3" view="heading-sm">
            Maryia Vashchayeva
          </Typography>
          <Style.InfoList>
            {details.map(([key, value]) => (
              <li key={key}>
                <Style.Highlight>{key}:</Style.Highlight> {value}
              </li>
            ))}
          </Style.InfoList>
          <a href="https://rs.school/ru/courses/reactjs" target="_blank" rel="noopener noreferrer">
            <Style.LinkToRS as="span">{LINK_TO_RS}</Style.LinkToRS>
            <Icon iconName="arrow" rotate={180} />
          </a>
        </Style.AuthorInfo>
        <Style.AuthorImg src="ava.webp" alt="Author Maryia Vashchayeva" />
        <Style.AboutInfo as="p">
          <span>{ABOUT_1}</span>
          <span>{ABOUT_2}</span>
        </Style.AboutInfo>
      </Style.AboutContent>
    </Style.AboutWrap>
  );
}
