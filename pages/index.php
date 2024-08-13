<!DOCTYPE html>
<html lang="ru">

<head>
    <meta charset="UTF-8">
    <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
    <title>myProject</title>
    <link rel="stylesheet" href="../styles/hover.css">
    <link rel="stylesheet" href="../styles/style.css">
</head>

<body>

    <div class="modal" id="myModal"> <!--МОДАЛЬНОЕ ОКНО-->

        <div class="modal-overlay" id="modalOverlay">

            <div class="modal-window" id="modalWindow">

                <div class="modal-header">
                
                    <div class="modal-headerBlock">
                            <a href="#"
                                class="modal-headerLink active"
                                id="signInLink">SIGN
                                IN
                            </a>
                    </div>
                
                    <div class="modal-headerBlock">
                        <a href="#" 
                            class="modal-headerLink"
                            id="signUpLink">SIGN
                            UP
                        </a>
                    </div>

                </div>


                    <form action="../server/login.php" method="POST" id="myForm">

                        <div class="modal-Block">

                            <input 
                                type="text"
                                class="modal-bodyInput"
                                placeholder="Username"
                                id="username"
                                name="username"
                            >
                        </div>

                        
                        <div class="modal-Block">

                            <input 
                                type="password"
                                class="modal-bodyInput"
                                placeholder="Password"
                                id="password"
                                name="password"
                            >
                        </div>
                        <!-- эти пидоры видны только при sign up -->
                        <div class="modal-Block hide additionalInput">

                            <input 
                                type="password"
                                class="modal-bodyInput"
                                placeholder="repeat password"
                                id="repeatPassword"
                                name="repeatPassword"
                            >
                        </div>

                        <div class="modal-Block hide additionalInput">

                            <input 
                                type="email"
                                class="modal-bodyInput"
                                placeholder="email"
                                id="email"
                                name="email"
                            >
                        </div>
                        <!-- эти пидоры видны только при sign up end-->
                        
                            <div 
                            class="modal-bodyCheckboxBlock" id="keepMe">
                                <input type="checkbox"
                                    class="modal-bodyCheckbox">
                                <span
                                    class="modal-bodyCheckboxText">Keep
                                    me logged in</span>
                            </div>
                        


                        <div class="modal-bodyButtonBlock">
                            <button
                                class="
                                button  
                                modal-bodyButton
                                hvr-shutter-in-vertical
                                black-theme
                                "
                                type="submit"
                                id="loginBtn"
                                > LOGIN
                        </button>
                        </div>

                        <div class="modal-bodyButtonBlock">
                            <a href="#"
                                class="modal-bodyForgotPasswordLink">Forgot
                                password?</a>
                        </div>

                    </form>

            </div>
        </div>

    </div>


    


    




    <script src="../scripts/modal.js"></script>
</body>

</html>