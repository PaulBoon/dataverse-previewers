import { Fragment, isValidElement } from 'react';

import { getTextDirection, tParts } from '../core/i18n';

/** Renders a translated message whose parameters may be React elements. */
export default function Message({ id, params = [] }) {
  const rtl = getTextDirection() === 'rtl';
  return tParts(id, ...params).map((part, index) => (
    <Fragment key={index}>{rtl && isValidElement(part) ? <bdi>{part}</bdi> : part}</Fragment>
  ));
}
