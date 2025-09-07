var nameInput = document.querySelector('#nameInput')
var emailInput = document.querySelector('#emailInput')
var passwordInput = document.querySelector('#passwordInput')
var alertMsg = passwordInput.nextElementSibling

var SignUpLink = document.querySelector('#SignUpLink')
var SignInLink = document.querySelector('#SignInLink')
var SignUpBtn = document.querySelector('#SignUpBtn')
var SignInBtn = document.querySelector('#SignInBtn')
var LogoutBtn = document.querySelector('#LogoutBtn')

var userForm = document.querySelector('form')

var loginPage = document.querySelector('#loginPage')
var homePage = document.querySelector('#homePage')
var welcomeMsg = document.querySelector('#welcomeMsg')

// & general
if (localStorage.getItem('Users')) {
    var userList = JSON.parse(localStorage.getItem('Users'))
} else {
    var userList = []
}

// & clear
function clear_Form_alertMsg() {
    nameInput.value = null;
    emailInput.value = null;
    passwordInput.value = null;
    alertMsg.classList.add('d-none')
}

// & issues
userForm.addEventListener('submit', function(e) {
    e.preventDefault()
})

// & links
SignUpLink.firstElementChild.addEventListener('click', function(e) {
    userForm.previousElementSibling.innerHTML = 'USER SIGNUP'
    nameInput.classList.remove('d-none')
    SignInBtn.classList.add('d-none')
    SignUpBtn.classList.remove('d-none')
    SignUpLink.classList.add('d-none')
    SignInLink.classList.remove('d-none')
    clear_Form_alertMsg()
})

SignInLink.firstElementChild.addEventListener('click', function(e) {
    userForm.previousElementSibling.innerHTML = 'USER LOGIN'
    nameInput.classList.add('d-none')
    SignUpBtn.classList.add('d-none')
    SignInBtn.classList.remove('d-none')
    SignInLink.classList.add('d-none')
    SignUpLink.classList.remove('d-none')
    clear_Form_alertMsg()
})

// & buttons

SignUpBtn.addEventListener('click', function(e) {
    var user = {
        name: nameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    }
    if (validateInputSignup()) {
        valid()
        userList.push(user)
        localStorage.setItem('Users', JSON.stringify(userList))
    } else {
        invalid()
    }
})

SignInBtn.addEventListener('click', function(e) {
    var result = validateInputLogin()
    if (result) {
        loginPage.classList.add('d-none')
        homePage.classList.remove('d-none')
        welcomeMsg.firstElementChild.innerHTML = result
        clear_Form_alertMsg()
    } else {
        invalid()
    }
})


LogoutBtn.addEventListener('click', function(e) {
    homePage.classList.add('d-none')
    loginPage.classList.remove('d-none')
})


// & validations
function validate(type) {
    for (var i = 0; i < userList.length; i++) {
        if (userList[i].email == emailInput.value) {
            if (type == 'signup') {
                return true
            } else {
                if (userList[i].password == passwordInput.value) {
                    return userList[i].name
                } else {
                    return false
                }
            }
        }
    }
    return false
}

function valid() {
    alertMsg.classList.remove('d-none')
    alertMsg.classList.replace('alert-danger', 'alert-success')
}

function invalid() {
    alertMsg.classList.remove('d-none')
    alertMsg.classList.replace('alert-success', 'alert-danger')
}

function validateInputLogin() {
    if (emailInput.value == '' || passwordInput.value == '') {
        alertMsg.innerHTML = 'All inputs required'
        return false
    } else {
        var userName = validate('login')
        if (userName) {
            return userName
        } else {
            alertMsg.innerHTML = 'user not exist ,invalid email or password'
            return false
        }
    }
}



function validateInputSignup() {
    regex = {
        nameInput: /^[\w\s-]{3,}$/,
        emailInput: /^\w+@gmail\.com$/,
        passwordInput: /^\w{3,}$/
    }
    if (nameInput.value == '' || emailInput.value == '' || passwordInput.value == '') {
        alertMsg.innerHTML = 'All inputs required'
        return false
    } else if (validate('signup')) {
        alertMsg.innerHTML = 'user already exist ,email exists'
        return false
    } else if (regex['nameInput'].test(nameInput.value) && regex['emailInput'].test(emailInput.value) && regex['passwordInput'].test(passwordInput.value)) {
        alertMsg.innerHTML = 'Success ,you can login now'
        return true
    } else {
        alertMsg.innerHTML = 'invalid, Name and Password at least 3 letters  & Email ends "@gmail.com"'
        return false
    }
}