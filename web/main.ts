/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Standalone browser bootstrap for the Ward-Beck M460 Console and Crosspoint Router.
 */

import { mountM460Router } from './index.ts';
import './standalone.css';

const rootElement = document.getElementById('m460RouterRoot');
if (rootElement) {
  mountM460Router(rootElement);
}
