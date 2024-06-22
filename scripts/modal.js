function createModal() {
  let modal = document.createElement("div");
  modal.classList.add("modal");
  modal.insertAdjacentHTML(
    "afterbegin",
    `
    <div class="modal-overlay">
        
        <div class="modal-window">

            <div class="modal-header">
                <div class="modal-headerBlock">
                    <a href="#" class="modal-headerLink active">SIGN IN</a>
                </div>
                <div class="modal-headerBlock">
                    <a href="#" class="modal-headerLink">SIGN UP</a>
                </div>
            </div>

                    <div class="modal-body">
                    
                        <form action="" method="">
                        
                            <div class="modal-bodyBlock">
                                
                                <input type="text" class="modal-bodyInput" placeholder="Username">
                            </div>
                    
                            <div class="modal-bodyBlock">
                                
                                <input type="text" class="modal-bodyInput" placeholder="Password">
                                
                                <div class="modal-bodyCheckboxBlock">
                                    <input type="checkbox" class="modal-bodyCheckbox">
                                    <span class="modal-bodyCheckboxText">Keep me logged in</span>
                                </div>
                            </div>

                        
                            <div class="modal-bodyButtonBlock">
                                <a href="#" class=
                                                "
                                                button  
                                                modal-bodyButton
                                                hvr-shutter-in-vertical
                                                "
                                >LOGIN</a>        
                            </div>

                            <div class="modal-bodyButtonBlock">
                                <a href="#" class="modal-bodyForgotPasswordLink">Forgot password?</a>        
                            </div>

                        </form>
                            
                    </div>
        </div>        
    </div>

        `
  );
  document.body.appendChild(modal);
  return modal;
}

$.modal = function (options) {
  const $modal = createModal(options);
  const timeout = 2000;
  let closing = false;
  return {
    open() {
      !closing && $modal.classList.add("open");
    },
    close() {
      closing = true;
      $modal.classList.remove("open");
      $modal.classList.add("hide");
      setTimeout(() => {
        $modal.classList.remove("hide");
      }, timeout);
    },
    destroy() {},
  };
};
