let retry = 0;
do {
    console.log("Executing a code");
    console.log("Retrying .... a code", retry);
    retry++;

} while (retry < 3);