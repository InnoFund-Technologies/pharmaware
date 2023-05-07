import { Button } from '@mui/material';
import constants from '../redux/constants';

const { shell } = require('electron');

const Help = () => (
  <div className="app_help row text-">
    <div className="col-12 col-xl-10 pr-xl-0">
      <div className="p-3 pb-4">
        <h4 className="mb-3" id="guidelines">
          Application Guidelines
        </h4>
        <p>
          The most commonly encountered conformance guidelines for accessibility
          is{' '}
          <Button
            variant="text"
            onClick={() =>
              shell.openExternal(
                'https://docs.microsoft.com/en-us/windows/win32/uxguide/controls'
              )
            }
          >
            Microsoft
          </Button>
        </p>
        <h4 className="mt-4 mb-3" id="keyNav">
          Keyboard Navigation
        </h4>
        <p>
          The Application responds to keyboard interactions from the user as
          well as emitting events when key press events happen.
        </p>
        <br />
        {constants.navTools.map((item) => (
          <div key={item.title}>
            <h4 className="mt-4 mb-3" id={item.title}>
              {item.title}
            </h4>
            <p>{item.helpText}</p>
            <div className="table">
              <div className="app_table_head border-bottom ml-5 py-2 row w-75">
                <span className="col-3 pr-4 text-right">Keys</span>
                <span className="col-9 pl-4">Description</span>
              </div>
              {item.options.map((row) => (
                <div
                  className="app_table_row border-bottom ml-5 row w-75"
                  key={row.key}
                >
                  <span className="col-3 pr-4 text-right">
                    <code>{row.key}</code>
                  </span>
                  <span className="col-9 pl-4">{row.desc}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="pb-4">
          <h4 className="mb-3">Feature</h4>
          <ul>
            <li>All Table columns have sort feature</li>
          </ul>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Store Configuration Options</h4>
          <p>
            Store configuration options make Point of Sale highly customizable.
            It is important to read this document to better understand how to
            best implement the application to meet your business needs.
          </p>
        </div>
        <h3 className="mb-3 font-weight-bold">Company Information</h3>
        <div className="pb-4">
          <h4 className="mb-3">Company Logo</h4>
          <p>
            This is your company&apos;s logo that will appear e.g. on quatations
            or any other company endorsed document. It also shows on your login
            screen.
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Delete Logo</h4>
          <p>This will remove your logo from the system.</p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Company Name (required)</h4>
          <p>The name of your company. This shows on company documents.</p>
        </div>
        <h4 className="mb-3 font-weight-bold">Taxes</h4>
        <div className="pb-4">
          <h4 className="mb-3">Delete Logo</h4>
          <p>This will remove your logo from the system.</p>
        </div>
        <h4 className="mb-3 font-weight-bold">Currency</h4>
        <div className="pb-4">
          <h4 className="mb-3">Currency Symbol</h4>
          <p>
            This defines the symbol used throughout the program such as on
            receipts and sales interface.
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Currency Code</h4>
          <p>
            This is an optional a label for the default currency. An example
            would be USD for US Dollars
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Exchange Rates</h4>
          <p>
            This table defines alternate currency denominations that will be
            accepted at time of payment while finishing a sale.
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Number Of Decimals</h4>
          <p>
            This decides how many decimals to display. The default value of is
            recommended. This setting means it will display 2 decimals.
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Thousands Separator</h4>
          <p>
            The symbol used to separate the output of thousands. Example a
            &apos;&#44;&apos; would look display like this 1,000 The Default is
            a &apos;&#44;&apos;.
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Decimal Point</h4>
          <p>
            The symbol to use for a decimal The Default is a
            &apos;&period;&apos;
          </p>
        </div>
        <div className="pb-4">
          <h4 className="mb-3">Delete Logo</h4>
          <p>This will remove your logo from the system.</p>
        </div>
      </div>
    </div>
  </div>
);

export default Help;
