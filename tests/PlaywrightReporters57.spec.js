//Reporters in playwright
//List Reporters List reporter is a default reporter it prints a line for each test being run
//Line Reports Line Reporters is more concise than the list reporter it uses a single line to report last finished test
//and prints failure when they occur.Line reporter is used for large test suites where it shows the progress does not spam 
// the output by listing all the tests
//Dot Reporter  Dot Reporter is very concise it only produces a single character per succesful test run List reporter is default 
//HTML Reporter self-contained folder that contains report for the test run that can be served as a web page
//BLOB Reporter Blob reports contain all the details about the test run and can be used later to produce any other report
//JSON Reporter JSon reporter produces and object with all information about the test tun Most likely you want to write the JSon to file 
//When running with  --reporter=json use playwright_JSON_OUTPUT_NAME environment variable
//JUnit Reporter JUnit produces a JUnit style xml report Most likely you want to write the report to an xl=ml file when running with --reporter=junit