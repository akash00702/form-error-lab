import assert from 'node:assert/strict';
import test from 'node:test';
import { validate } from './validate.mjs';
const cases = [
  [
    "empty form",
    {},
    [
      "name",
      "email",
      "workshop"
    ]
  ],
  [
    "international name and email alias",
    {
      "name": "  নদী ",
      "email": " river+workshop@example.com ",
      "workshop": "layout"
    },
    []
  ],
  [
    "malformed address",
    {
      "name": "River",
      "email": "a@@example.com",
      "workshop": "javascript"
    },
    [
      "email"
    ]
  ],
  [
    "unexpected workshop",
    {
      "name": "River",
      "email": "a@example.com",
      "workshop": "other"
    },
    [
      "workshop"
    ]
  ],
  [
    "overlong values",
    {
      "name": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "email": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com",
      "workshop": "accessibility"
    },
    [
      "name",
      "email"
    ]
  ],
  [
    "space-only input",
    {
      "name": "   ",
      "email": "  ",
      "workshop": "javascript"
    },
    [
      "name",
      "email"
    ]
  ],
  [
    "edge lengths",
    {
      "name": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "email": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@example.com",
      "workshop": "layout"
    },
    []
  ]
];
for (const [label, input, keys] of cases) {
  test(label, () => assert.deepEqual(Object.keys(validate(input)), keys));
}

test('form feedback, error navigation and successful resubmit (simulated DOM)', async () => {
  const nodes = Object.fromEntries(['registration','error-summary','summary-heading','error-list','status','name','email','workshop','name-error','email-error','workshop-error','submit'].map(id => [id, makeNode(id)]));
  function makeNode(id = '') {
    return {id, value:'', hidden:false, disabled:true, textContent:'', attrs:{}, children:[], events:{},
      addEventListener(type, callback) {this.events[type]=callback;},
      setAttribute(k,v) {this.attrs[k]=v;},
      removeAttribute(k) {delete this.attrs[k];},
      append(node) {this.children.push(node);},
      replaceChildren() {this.children=[];},
      focus() {this.focused=true;}
    };
  }
  globalThis.document={querySelector:sel=>nodes[sel.slice(1)],getElementById:id=>nodes[id],createElement:()=>makeNode()};
  try {
    await import('./app.mjs');
    assert.equal(nodes.submit.disabled,false);
    let prevented=false;
    const event={preventDefault(){prevented=true;}};
    nodes.registration.events.submit(event);
    assert.equal(prevented,true);
    assert.equal(nodes['summary-heading'].textContent,'Fix 3 fields');
    assert.equal(nodes['error-summary'].focused,true);
    assert.equal(nodes['error-list'].children.length,3);
    const link=nodes['error-list'].children[0].children[0];
    link.events.click(event);
    assert.equal(nodes.name.focused,true);
    assert.equal(nodes.name.attrs['aria-describedby'],'name-error');
    nodes.name.value='River'; nodes.email.value='river@example.com'; nodes.workshop.value='layout';
    nodes.registration.events.submit(event);
    assert.equal(nodes['error-summary'].hidden,true);
    assert.equal(nodes['error-list'].children.length,0);
    assert.equal(nodes.name.attrs['aria-invalid'],undefined);
    assert.match(nodes.status.textContent,/Demo accepted/);
  } finally {delete globalThis.document;}
});
