import type { ImageProps } from './types';
import * as Style from './styled';
import { Loader } from '../Loader';
import { useState } from 'react';
import { Icon } from '../Icon';

export function Image({ src, alt, ...rest }: ImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleOnLoad = () => {
    setIsLoaded(true);
  };

  const handleOnError = () => {
    setHasError(true);
  };

  return (
    <Style.ImageWrap key={src} {...rest}>
      {hasError ? (
        <Icon iconName="logo" iconSize="LG" />
      ) : (
        <>
          {!isLoaded && (
            <Style.ImageLoader>
              <Loader />
            </Style.ImageLoader>
          )}

          <Style.ImageTag
            hidden={!isLoaded}
            onLoad={handleOnLoad}
            onError={handleOnError}
            src={src}
            alt={alt}
          />
        </>
      )}
    </Style.ImageWrap>
  );
}
