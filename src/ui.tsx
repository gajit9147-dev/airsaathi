import React from 'react';
export const FileCard=({children}:any)=><main className="page">{children}</main>;
export const Header=({title,fact,intro}:any)=><header><h1>{title}</h1><p className="fact">{fact}</p><p>{intro}</p></header>;
export const Group=({label,children}:any)=><section className="group"><h2>{label}</h2>{children}</section>;
export const Paragraph=({children}:any)=><p>{children}</p>;
export const Callout=({title,children,tone}:any)=><aside className={'callout '+(tone||'')}><strong>{title}</strong><div>{children}</div></aside>;
export const Closing=({children}:any)=><footer>{children}</footer>;
export const TextLink=({href,children}:any)=><a href={href} target="_blank" rel="noreferrer">{children}</a>;
