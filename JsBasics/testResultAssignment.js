let responseCode=200; 

if (responseCode >= 100 && responseCode<=599) {
    if(responseCode>=100 && responseCode<=199)
    {
        console.log("Informational ")
    }
    else if (responseCode>=200 && responseCode<=299)
    {
        console.log("successful")
    }
     else if (responseCode>=300 && responseCode<=399)
    {
        console.log("Redirectional")
    }
     else if (responseCode>=400 && responseCode<=499)
    {
        console.log("Client Error ")
    }
     else if (responseCode>=500 && responseCode<=599)
    {
        console.log("Server Error")
    }


}
else{

    console.log("Unknown Status Code")

}

