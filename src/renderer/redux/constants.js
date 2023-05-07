export default {
  activationStatus: true,
  vatValues: {
    USD: {
      rangeOne: { vat: 0.0, limit: 5000 },
      rangeTwo: { vat: 0.02, limit: 20000 },
      rangeThree: { vat: 0.03, limit: 50000 },
      rangeFour: { vat: 0.04, limit: 50000 },
    },
    RTGS: { transactional: 0.145 },
  },
  login: { name: 'brendon', password: 'chirume' },
  navigation: [
    {
      title: 'General',
      methods: [{ name: 'Reprint Receipt', method: 'receipts' }],
      options: [
        {
          name: 'POS',
          cmmd: 'ctrl + P',
          href: '/general/pos',
        },
        {
          name: 'Sales History',
          cmmd: 'ctrl + S',
          href: '/general/sales-hist',
        },
        { name: 'Patients', cmmd: 'ctrl + P', href: '/dispensing/patients' },
        {
          name: 'Merge Patients',
          cmmd: 'ctrl + P',
          href: '/general/merge-patients',
        },
        { name: 'Labels', cmmd: 'ctrl + P', href: '/general/labels' },
        { name: 'Dispense', cmmd: 'ctrl + P', href: '/dispensing/dispense/n' },
        {
          name: 'Script Mnt',
          cmmd: 'ctrl + P',
          href: '/dispensing/scriptmaint',
        },
        {
          name: 'Suspended RX',
          cmmd: 'ctrl + P + S',
          href: '/general/suspended',
        },
        {
          name: 'Quotation',
          cmmd: 'ctrl + P',
          href: '/dispensing/quotation/all',
        },
      ],
    },
    {
      title: 'Transactions',
      options: [
        {
          name: 'Petty Cash',
          cmmd: 'ctrl + P',
          href: '/transactions/pettycash',
        },
        { name: 'Payments', cmmd: 'ctrl + P', href: '/transactions/payments' },
        {
          name: 'Trans Enquiry',
          cmmd: 'ctrl + P',
          href: '/transactions/trans-enquiry',
        },
        {
          name: 'Invoicing',
          cmmd: 'ctrl + P',
          href: '/transactions/invoicing',
        },
        {
          name: 'Batch Invoicing',
          cmmd: 'ctrl + P',
          href: '/transactions/batch-invoicing',
        },
      ],
    },
    {
      title: 'Purchases',
      options: [
        { name: 'Orders', cmmd: 'ctrl + O', href: '/purchases/order' },
        {
          name: 'Stock In',
          cmmd: 'ctrl + s',
          href: '/purchases/stock',
        },
        {
          name: 'Invoices',
          cmmd: 'ctrl + i',
          href: '/purchases/inv/n',
        },
      ],
    },
    {
      title: 'Inventory',
      options: [
        { name: 'Inventory', cmmd: 'ctrl + P', href: '/inventory' },
        { name: 'Suppliers', cmmd: 'ctrl + P', href: '/inventory/suppliers' },
        {
          name: 'Manufacturers',
          cmmd: 'ctrl + P',
          href: '/inventory/manufacturers',
        },
        {
          name: 'Inv Write Off',
          cmmd: 'ctrl + P',
          href: '/inventory/write-off',
        },
        {
          name: 'I.B.T',
          cmmd: 'ctrl + P',
          href: '/inventory/ibt',
        },
        { name: 'Near Expiry', cmmd: 'ctrl + P', href: '/inventory/nearexp' },
        {
          name: 'Transfere Stock',
          cmmd: 'ctrl + P',
          href: '/inventory/transfereStock',
        },
        {
          name: 'Receive Stock',
          cmmd: 'ctrl + P',
          href: '/inventory/receive-stock',
        },
        { name: 'Stock Out', cmmd: 'ctrl + P', href: '/inventory/stockout' },
        { name: 'Inventory Count', cmmd: 'ctrl + P', href: '/inventory/count' },
        {
          name: 'Price Changes',
          cmmd: 'ctrl + P',
          href: '/inventory/price-change',
        },
      ],
    },
    {
      title: 'Reports',
      options: [
        { name: 'Stocks', cmmd: 'ctrl + P', href: '/reports/stocks' },
        { name: 'Mediacal Aid', cmmd: 'ctrl + P', href: '/reports/med-aid' },
        {
          name: 'Product History',
          cmmd: 'ctrl + P',
          href: '/reports/prod-hist',
        },
        { name: 'System Logs', cmmd: 'ctrl + P', href: '/reports/sys-logs' },
      ],
    },
    {
      title: 'Functions',
      methods: [
        { name: 'Start of Day', method: '' },
        { name: 'Cut-off (x-read)', method: 'xRead' },
        { name: 'Day End (z-read)', method: 'zRead' },
        { name: 'Backup', method: 'backup' },
      ],
      options: [],
    },
  ],
  navAdmin: [
    {
      title: 'Administation',
      options: [
        {
          name: 'Change Pswd',
          cmmd: 'ctrl + P',
          href: '/admin/change-pasword',
        },
        { name: 'Users', cmmd: 'ctrl + P', href: '/admin/users' },
        { name: 'Brunches', cmmd: 'ctrl + P', href: '/admin/brunches' },
        { name: 'V.A.T codes', cmmd: 'ctrl + P', href: '/admin/vat-codes' },
        { name: 'Control Panel', cmmd: 'ctrl + P', href: '/admin/panel' },
        { name: 'Locumn', cmmd: 'ctrl + P', href: '/admin/locumn' },
      ],
      methods: [
        { name: 'Open Drawer', method: 'pass' },
        { name: 'Lock Drawer', method: 'pass' },
      ],
    },
  ],
  navTools: [
    {
      title: 'Navigation.',
      helpText: 'You can use the keys to move the focus.',
      options: [
        { key: 'tab', desc: 'Navigate to next selectable element' },
        { key: 'shift + tab', desc: 'Navigate to previous selectable element' },
        { key: 'Arrow up', desc: 'Navigate up the list of options' },
        { key: 'Arrow down', desc: 'Navigate down the list of options' },
        { key: 'Arrow left', desc: 'Navigate between options' },
        { key: 'Arrow right', desc: 'Navigate between options' },
        { key: 'Esc', desc: 'To exit modals' },
      ],
    },
    {
      title: 'Sorting',
      helpText: 'You can use the keys to move the focus.',
      options: [
        { key: 'tab', desc: 'Navigate to next selectable element' },
        { key: 'shift + tab', desc: 'Navigate to previous selectable element' },
        { key: 'Arrow up', desc: 'Navigate up the list of options' },
        { key: 'Arrow down', desc: 'Navigate down the list of options' },
        { key: 'Arrow left', desc: 'Navigate between options' },
        { key: 'Arrow right', desc: 'Navigate between options' },
      ],
    },
  ],
  editpatientDetailsMode: false,

  statiticsPage: [
    {
      title: 'Total Sales',
      nav: ['Time', 'Sales', 'Return', 'Net'],
      row: [
        {
          time: 'Today',
          type: 560,
          return: 404,
          net: 148876,
        },
        {
          time: 'Yesterday',
          type: 570,
          return: 757,
          net: 1488777,
        },
        {
          time: 'Last Month',
          type: 50,
          return: 505,
          net: 14887,
        },
        {
          time: 'Financial Year',
          type: 5781554,
          return: 577421,
          net: 876514812,
        },
      ],
    },
    {
      title: 'Total Purchases',
      nav: ['Time', 'Purchases', 'Return', 'Net'],
      row: [
        {
          time: 'Today',
          type: 560,
          return: 404,
          net: 148876,
        },
        {
          time: 'Yesterday',
          type: 570,
          return: 757,
          net: 1488777,
        },
        {
          time: 'Last Month',
          type: 50,
          return: 505,
          net: 14887,
        },
        {
          time: 'Financial Year',
          type: 5781554,
          return: 577421,
          net: 876514812,
        },
      ],
    },
  ],
  drug: {
    categories: ['HR', 'P', 'PIM', 'PP', 'PP10', 'N'],
    forms: ['tab', 'sol', 'cre', 'oint', 'inj', 'sus', 'syr'],
    dept: ['Dispensary', 'OTC'],
    dosages: {
      t: 'take one',
      tt: 'take two',
      ttt: 'take three',
      tttt: 'take four',
      po: 'orally',
      rectally: 'rectally',
      subq: 'subcutaneous',
      im: 'intramuscularly',
      iv: 'intravenous',
      od: 'right eye',
      os: 'left eye',
      ou: 'both eyes',
      qd: 'once a day',
      bid: 'twice a day',
      tid: 'three times daily',
      qid: 'four times a day',
      qhs: 'before bed',
      days5: 'five times a day',
      q4h: 'every four hours',
      q6h: 'every six hours',
      qod: 'every other day',
      prn: 'as needed',
      qtt: 'drop',
      ac: 'before meals',
      pc: 'after meals',
    },
  },
  formOptions: {
    gender: ['Male', 'Female', 'Other'],
    prefixes: ['Miss', 'Ms', 'Mrs', 'Mr', 'Mst'],
  },

  tenderOptions: ['all', 'cash', 'credit card', 'ecocash', 'usd', 'rtgs'],
  tenderSummary: {
    xRead: {
      reads: [
        { xR: 'float', amt: 20, method: '' },
        { xR: 'expected drawer', method: 'calculated_ed' },
        { xR: 'transaction void', amt: 2, method: 'calculated_tv' },
        { xR: 'transaction count', method: 'calculated_tc' },
        { xR: 'total expenses', amt: 12, method: 'calculated_te' },
        { xR: 'item refund', amt: 1, method: '' },
        { xR: 'average trans value', method: 'calculated_atv' },
      ],
      vat: [
        {
          name: 'vat',
          goods: 22,
          tax: 'calculated_tax',
          gross: 'calculated_gross',
        },
      ],
    },
    zRead: [
      { zR: 'cash', amt: 260 },
      { zR: 'credit card', amt: 3508 },
      { zR: 'ecocash', amt: 2548 },
      { zR: 'usd', amt: 150 },
      { zR: 'rtgs', amt: 5347 },
    ],
  },
};
