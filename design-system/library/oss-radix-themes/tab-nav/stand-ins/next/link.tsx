// Stand-in for next/link: a plain link, since this part is not running inside Next.js.
import * as React from 'react';
export default function Link({ href, children, ...rest }: any) { return <a href={typeof href === 'string' ? href : '#'} {...rest}>{children}</a>; }
