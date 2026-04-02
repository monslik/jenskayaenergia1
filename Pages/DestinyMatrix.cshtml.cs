using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using SiteJenskaiaEnergia.Services;

namespace SiteJenskaiaEnergia.Pages;

public class DestinyMatrixModel : PageModel
{
    [BindProperty]
    [DataType(DataType.Date)]
    [Display(Name = "Дата рождения")]
    public DateTime? BirthDate { get; set; }

    public DestinyMatrixResult? Result { get; set; }

    public void OnGet()
    {
    }

    public IActionResult OnPost()
    {
        if (!BirthDate.HasValue)
        {
            ModelState.AddModelError(string.Empty, "Укажите дату рождения.");
            return Page();
        }

        try
        {
            var dt = BirthDate.Value;
            Result = DestinyMatrixCalculator.Compute(dt.Day, dt.Month, dt.Year);
        }
        catch (ArgumentOutOfRangeException)
        {
            ModelState.AddModelError(string.Empty, "Некорректная дата.");
            return Page();
        }

        return Page();
    }
}
