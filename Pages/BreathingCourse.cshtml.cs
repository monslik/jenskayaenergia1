using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace SiteJenskaiaEnergia.Pages;

public class BreathingCourseModel : PageModel
{
    public const decimal PriceRub = 2990m;

    [BindProperty]
    public CheckoutInput Input { get; set; } = new();

    public void OnGet()
    {
        if (User.Identity?.IsAuthenticated == true && !string.IsNullOrEmpty(User.Identity?.Name))
            Input.Email = User.Identity!.Name!;
    }

    public IActionResult OnPostCheckout()
    {
        if (!Input.AgreeTerms)
            ModelState.AddModelError(nameof(Input.AgreeTerms), "Нужно согласие с условиями и офертой.");

        if (!ModelState.IsValid)
            return Page();

        TempData["CheckoutOk"] = true;
        TempData["CheckoutEmail"] = Input.Email;
        return RedirectToPage();
    }

    public class CheckoutInput
    {
        [Required(ErrorMessage = "Укажите email — туда придёт доступ к курсу.")]
        [EmailAddress(ErrorMessage = "Некорректный email.")]
        [Display(Name = "Email")]
        public string Email { get; set; } = "";

        [Display(Name = "Способ оплаты")]
        public string PaymentMethod { get; set; } = "card";

        public bool AgreeTerms { get; set; }
    }
}
