import { Fragment } from 'react';

import { tParts } from '../core/i18n';

/** Renders a translated message whose parameters may be React elements. */
export default function Message({ id, params = [] }) {
  return tParts(id, ...params).map((part, index) => <Fragment key={index}>{part}</Fragment>);
}
