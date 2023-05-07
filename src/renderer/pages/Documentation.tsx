import {
  Box,
  Button,
  Divider,
  FormHelperText,
  Grid,
  Typography,
} from '@mui/material';
import constants from '../redux/constants';

const Documentation = () => (
  <>
    <Typography variant="h4">Documentation</Typography>
    <Divider sx={{ py: 3 }} />

    <Typography variant="h5">Introduction</Typography>
    <br />
    <Typography>
      The goal of Pharmaware software is to help you focus on your sales and
      your customers. It is designed for pharmacies who wish to streamline
      customer checkouts, tracking sales, making purchase orders, counting stock
      or preparing invoices. This appliaction is an organizer, an analyser and a
      time saver!
    </Typography>
    <br />
    <Typography variant="h5">Table of Contents</Typography>
    <br />
    <ul>
      <li>Getting Started</li>
      <li>Printing</li>
      <li>Getting Started</li>
      <li>Getting Started</li>
    </ul>
    <br />
    <Typography variant="h5">Something missing?</Typography>
    <br />
    <Typography>
      If something is missing in the documentation or if you found some part
      confusing, please send us an email If something is missing in the
      documentation or if you found some part confusing, please send us an email{' '}
      <a href="mailto: tchirume@gmail.com">tchirume@gmail.com</a> with your
      suggestions for improvement. We love hearing from you! with your
      suggestions for improvement. We love hearing from you!
    </Typography>

    <div hidden className="col-12 col-xl-10 pr-xl-0">
      <div className="p-3 pb-4">
        <Typography variant="h5">Application Guidelines</Typography>
        <Typography>
          The most commonly encountered conformance guidelines for accessibility
          is
          <Button
            onClick={() => {
              // shell.openExternal(
              //   'https://docs.microsoft.com/en-us/windows/win32/uxguide/controls'
              // )
            }}
          >
            Microsoft
          </Button>
        </Typography>
        <br />
        <Typography variant="h5" id="keyNav">
          Keyboard Navigation
        </Typography>
        <br />
        <FormHelperText>
          The Application responds to keyboard interactions from the user as
          well as emitting events when key press events happen.
        </FormHelperText>
        <br />

        {constants.navTools.map((item, index) => {
          const key = `documentation-table-cont-row-${index}`;
          return (
            <Grid key={key} container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="h5">{item.title}</Typography>
              </Grid>
              <Grid item xs={12}>
                <FormHelperText>{item.helpText}</FormHelperText>
              </Grid>
              <Grid item container xs={8} spacing={2}>
                <Grid
                  item
                  xs={12}
                  justifyContent="center"
                  spacing={3}
                  container
                >
                  <Grid container item xs={4} justifyContent="flex-end">
                    Keys
                  </Grid>
                  <Grid container item xs={8} justifyContent="flex-start">
                    Description
                  </Grid>
                </Grid>
                <Grid item xs={11}>
                  <Divider />
                </Grid>
                {item.options.map((row, i) => {
                  const childKey = `documentation-table-row-${i}`;
                  return (
                    <Grid
                      item
                      xs={12}
                      justifyContent="center"
                      spacing={3}
                      container
                      key={childKey}
                    >
                      <Grid container item xs={4} justifyContent="flex-end">
                        <Box
                          component="code"
                          sx={{
                            color: ' #fff',
                            backgroundColor: '#343a40',
                            padding: ' 0.25em 0.4em',
                            lineHeight: 1,
                            textAlign: 'center',
                            whiteSpace: 'nowrap',
                            verticalAlign: 'baseline',
                            fontFamily: 'revert',
                            borderRadius: '0.25rem',
                          }}
                        >
                          {row.key}
                        </Box>
                      </Grid>
                      <Grid container item xs={8} justifyContent="flex-start">
                        {row.desc}
                      </Grid>
                      <Grid item xs={12}>
                        <Divider />
                      </Grid>
                    </Grid>
                  );
                })}
              </Grid>
            </Grid>
          );
        })}
        <Grid item>
          <Typography variant="h5">Feature</Typography>
          <ul>
            <li>All Table columns have sort feature</li>
          </ul>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Store Configuration Options</Typography>
          <Typography>
            Store configuration options make Point of Sale highly customizable.
            It is important to read this document to better understand how to
            best implement the application to meet your business needs.
          </Typography>
        </Grid>
        <Divider />
        <h3 className="mb-3 font-weight-bold">Company Information</h3>
        <Grid item>
          <Typography variant="h5">Company Logo</Typography>
          <Typography>
            This is your company&apos;s logo that will appear e.g. on quatations
            or any other company endorsed document. It also shows on your login
            screen.
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Delete Logo</Typography>
          <Typography>This will remove your logo from the system.</Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Company Name (required)</Typography>
          <Typography>
            The name of your company. This shows on company documents.
          </Typography>
        </Grid>
        <Divider />
        <Typography variant="h5">Taxes</Typography>
        <Grid item>
          <Typography variant="h5">Delete Logo</Typography>
          <Typography>This will remove your logo from the system.</Typography>
        </Grid>
        <Divider />
        <Typography variant="h5">Currency</Typography>
        <Grid item>
          <Typography variant="h5">Currency Symbol</Typography>
          <Typography>
            This defines the symbol used throughout the program such as on
            receipts and sales interface.
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Currency Code</Typography>
          <Typography>
            This is an optional a label for the default currency. An example
            would be USD for US Dollars
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Exchange Rates</Typography>
          <Typography>
            This table defines alternate currency denominations that will be
            accepted at time of payment while finishing a sale.
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Number Of Decimals</Typography>
          <Typography>
            This decides how many decimals to display. The default value of is
            recommended. This setting means it will display 2 decimals.
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Thousands Separator</Typography>
          <Typography>
            The symbol used to separate the output of thousands. Example a
            &quot;,&quot; would look display like this 1,000 The Default is a
            &quot;,&quot;.
          </Typography>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Decimal Point</Typography>
          <FormHelperText>
            The symbol to use for a decimal The Default is a &quot;.&quot;
          </FormHelperText>
        </Grid>
        <Divider />
        <Grid item>
          <Typography variant="h5">Delete Logo</Typography>
          <Typography>This will remove your logo from the system.</Typography>
        </Grid>
        <Divider />

        <Divider />
      </div>
    </div>
  </>
);
export default Documentation;
