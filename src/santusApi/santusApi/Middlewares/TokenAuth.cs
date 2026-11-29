using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using santusApi.Models;
using System.Security.Claims;

namespace santusApi.Middlewares
{
    public class TokenAuth : ActionFilterAttribute
    {
        private readonly ApplicationDbContext _applicationDbContext;

        public TokenAuth(ApplicationDbContext applicationDbContext)
        {
            _applicationDbContext = applicationDbContext;
        }

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            string? token = context.HttpContext.Request.Headers["Authorization"];

            if (token == null)
            {
                context.Result = new UnauthorizedResult();
                return;
            }

            UserModel? model = _applicationDbContext.Users.FirstOrDefault(x => x.Token == token);

            if (model == null)
            {
                context.Result = new UnauthorizedResult();
                return;
            }

            var claims = new List<Claim>
            {
                new Claim("id", model.Id.ToString()),
            };

            ClaimsIdentity id = new ClaimsIdentity(claims, "token",
                ClaimsIdentity.DefaultNameClaimType, ClaimsIdentity.DefaultRoleClaimType);

            context.HttpContext.User = new System.Security.Claims.ClaimsPrincipal(id);
        }
    }
}
