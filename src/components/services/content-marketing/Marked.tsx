import React from 'react';
import s from './Content.module.css';

/** Text with its *starred* words run over by the highlighter. */
export const Marked: React.FC<{ text: string }> = ({ text }) =>
  text.split('*').map((part, i) => (i % 2 ? <mark key={i} className={s.marker}>{part}</mark> : <React.Fragment key={i}>{part}</React.Fragment>));
