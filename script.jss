
function showPage(id) {
        let pages = document.querySelectorAll(".page");

            pages.forEach(function(page) {
                        page.style.display = "none";
            });

                document.getElementById(id).style.display = "block";
}

            })
}