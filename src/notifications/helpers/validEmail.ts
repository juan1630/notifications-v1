export function checkIfEmailInString(text: string):boolean { 
    var re = /(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/;
    return re.test(text);
}


export function isValidPhonenumber(phone: string) {
    return /^(\d{1,13}|\+\d{1,12})$/.test(phone);
}

export function isValidContent(content: string) {
    console.log(content.length)
    return content.length <= 160;
}

export function isValidToken (token: string) {
    return typeof token == 'string';
}