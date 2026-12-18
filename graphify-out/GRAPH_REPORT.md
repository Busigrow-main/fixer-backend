# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 367 files · ~216,226 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3606 nodes · 9883 edges · 199 communities (97 shown, 102 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 501 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `627471fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- OnboardingAnalyticsService
- OpsController
- mongoose
- ShopPartHelpController
- package.json
- AppliancesController
- booking.schema.ts
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackController
- technician-schedule.ts
- UsersService
- leads.service.ts
- SettlementsController
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.spec.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- RecordSettlementPaymentDto
- elasticsearch
- TechnicianOnboardingService
- home-data.integration.spec.ts
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- Prop
- GstService
- TechnicianAuthService
- fixxer-code.ts
- build-shop-api-docx.py
- scripts
- @nestjs/mongoose
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsController
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- CasePromiseController
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- SparePartsService
- JobSheetService
- steps
- EarningsService
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- ops-queue.service.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- PartOrdersController
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- JobCompletionService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- case-promise.dto.ts
- job-sheet-defaults.ts
- @nestjs/schedule
- technician-onboarding.service.ts
- UpdateOrderBillDto
- OffersService
- jest
- VisitsService
- AppliancesService
- .update
- fix-spare-part-unit-prices.js
- feedback.service.spec.ts
- eslint.config.mjs
- .getHome
- OtpService
- part-order.schema.ts
- .update
- EmailOtpService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EmailPreviewController
- BookingsController
- seed-admin.js
- InstallationController
- fixxer-autodeploy.sh
- technician-jobs.service.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- erp-scope.spec.ts
- quality-checks.sh
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- SearchService
- TechnicianVerificationService
- UpdateOpsPendingWorkDto
- SettlementStatus
- wishlist.dto.ts
- TechniciansService
- inclusive-invoice.ts
- bookings.controller.ts
- SubmitFeedbackDto
- FeedbackService
- .bulkUpload
- ShopPartHelpQueryDto
- UpdateServiceablePincodeDto
- UpdateFeedbackFollowUpDto
- OpsSettingsService
- Prop
- SettlementPaymentStatus
- assertValidCalendarDate
- technician-onboarding.controller.ts
- ops-settings.service.ts
- search.module.ts
- FeedbackFollowUpQueryDto
- UpdateOpsSettingsDto
- SettlementAdjustment
- SettlementsModule
- PerformanceSummaryModule

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 163 edges
2. `mongoose` - 142 edges
3. `@nestjs/mongoose` - 141 edges
4. `BookingsService` - 89 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 57 edges
9. `Roles()` - 55 edges
10. `TechniciansService` - 53 edges

## Surprising Connections (you probably didn't know these)
- `presentCompletionBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/booking-change-history.ts
- `presentTechnicianBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/jobs/technician-jobs.service.ts → src/bookings/booking-change-history.ts
- `sealCode()` --calls--> `issueFixxerCode()`  [EXTRACTED]
  src/bookings/bookings.state-machine.spec.ts → src/bookings/fixxer-code.ts
- `EmailPreviewController` --references--> `Roles()`  [EXTRACTED]
  src/bookings/email-preview.controller.ts → src/auth/decorators/roles.decorator.ts
- `presentCompletionBooking()` --calls--> `stripFixxerCodeSecrets()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/fixxer-code.ts

## Import Cycles
- None detected.

## Communities (199 total, 102 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.07
Nodes (31): @nestjs/testing, AssignSlotInput, INVOICE_TEMPLATE_VERSION, SLOT_END_MINUTES, sealCode(), issueFixxerCode(), BookingDocument, MapApplianceInput (+23 more)

### Community 4 - "OnboardingAnalyticsService"
Cohesion: 0.21
Nodes (3): OnboardingAnalyticsService, AllowedPincodeDocument, PaymentOrderDocument

### Community 6 - "mongoose"
Cohesion: 0.05
Nodes (51): mongoose, Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType (+43 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.04
Nodes (61): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+53 more)

### Community 10 - "booking.schema.ts"
Cohesion: 0.06
Nodes (47): mongodb-memory-server, AdditionalChargeSchema, AddressDataSchema, Booking, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntrySchema, BookingSchema, GpsLocationSchema (+39 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.22
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (9): BookingAuditContext, BookingChangeEventInput, BookingsService, getServiceNow(), assertNotInPast(), describeSlotClash(), SlotCheck, slotCheckHasClash() (+1 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (33): BookingSlotShiftScheduler, TERMINAL_BOOKING_STATUSES, assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot() (+25 more)

### Community 16 - "UsersService"
Cohesion: 0.12
Nodes (7): bcrypt, @nestjs/jwt, AuthTokens, OtpSession, RefreshToken, RefreshTokenDocument, UsersService

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (36): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+28 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.21
Nodes (3): class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (8): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.spec.ts"
Cohesion: 0.11
Nodes (31): supertest, JOB_PAYOUT_TYPES, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING (+23 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, axios@^1.16.1, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4 (+28 more)

### Community 29 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "home-data.integration.spec.ts"
Cohesion: 0.09
Nodes (11): OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema, OfferTheme (+3 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.16
Nodes (7): allocateGrossDiscount(), inclusiveInvoiceBreakdown(), money(), isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService, PartOrder

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.09
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "Prop"
Cohesion: 0.20
Nodes (12): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+4 more)

### Community 37 - "GstService"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.13
Nodes (3): TechnicianAuthController, TechnicianAuthService, TokenService

### Community 39 - "fixxer-code.ts"
Cohesion: 0.16
Nodes (13): passport-jwt@^4.0.1, passport-jwt, JwtStrategy, assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey() (+5 more)

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "@nestjs/mongoose"
Cohesion: 0.05
Nodes (39): @nestjs/mongoose, AdminModule, AppModule, AppliancesModule, AuthModule, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema (+31 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "AuthService"
Cohesion: 0.18
Nodes (4): AuthService, LocalStrategy, UserDocument, isDuplicateKey()

### Community 47 - "checkout.service.ts"
Cohesion: 0.21
Nodes (15): cartLineId(), InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES (+7 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.10
Nodes (33): isImageFile(), listImageFiles(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, SEED_JSON, skuImageDir() (+25 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.19
Nodes (7): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "CasePromiseController"
Cohesion: 0.06
Nodes (6): branchFilter(), BranchScopedRequest, CasePromiseController, CasePromiseService, ErpController, ErpService

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.17
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.14
Nodes (6): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.17
Nodes (19): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+11 more)

### Community 70 - "ops-queue.service.ts"
Cohesion: 0.16
Nodes (8): OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsThresholds

### Community 73 - "dotenv"
Cohesion: 0.09
Nodes (14): serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry(), NON_OCCUPYING (+6 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.19
Nodes (20): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+12 more)

### Community 76 - "SettlementsService"
Cohesion: 0.18
Nodes (6): businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService, windowForBusinessDate()

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.06
Nodes (37): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService (+29 more)

### Community 80 - "paths.ts"
Cohesion: 0.26
Nodes (16): getArg(), getArgNumber(), parseArgs(), filterBySku(), loadStockUpload(), parseCapacityTon(), parseModelCode(), parseSeries() (+8 more)

### Community 81 - "settlement.ts"
Cohesion: 0.16
Nodes (21): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+13 more)

### Community 84 - "TechnicianEngineService"
Cohesion: 0.10
Nodes (9): isTechOccupyingStatus(), TechnicianEngineService, toHttp(), isFixxerStaff(), buildJobsService(), buildProfile(), buildService(), presentTechnicianBooking() (+1 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "JobCompletionService"
Cohesion: 0.22
Nodes (4): formatSequentialInvoiceNumber(), invoiceFyCode(), JobCompletionService, presentCompletionBooking()

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "case-promise.dto.ts"
Cohesion: 0.38
Nodes (8): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromiseDocument, CasePromiseStatus, CasePromiseType

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "@nestjs/schedule"
Cohesion: 0.21
Nodes (3): @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 99 - "technician-onboarding.service.ts"
Cohesion: 0.07
Nodes (16): OnboardingProgressHelper, INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY, AllowedPincode, AllowedPincodeSchema (+8 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.08
Nodes (3): AdminOffersController, OffersController, OffersService

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 104 - "AppliancesService"
Cohesion: 0.14
Nodes (7): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "feedback.service.spec.ts"
Cohesion: 0.20
Nodes (8): FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema, Feedback, FeedbackDocument, FeedbackSchema

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 112 - "part-order.schema.ts"
Cohesion: 0.48
Nodes (5): ApplianceOrderItem, BillLineItem, InvoiceSoldBy, OrderInvoiceData, OrderItem

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "technician-jobs.service.ts"
Cohesion: 0.14
Nodes (12): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, stripFixxerCodeSecrets() (+4 more)

### Community 135 - "erp-scope.spec.ts"
Cohesion: 0.24
Nodes (3): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 158 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.16
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 162 - "inclusive-invoice.ts"
Cohesion: 0.24
Nodes (8): findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType, InvoiceSupplyType, resolveInvoiceSupplyType()

### Community 163 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 173 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 174 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

### Community 176 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 177 - "ops-settings.service.ts"
Cohesion: 0.39
Nodes (4): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument

### Community 178 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

## Knowledge Gaps
- **34 isolated node(s):** `RFC-2047`, `BUSINESS`, `TECHNICIAN`, `NEW`, `CONTACTED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1088 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **102 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `mongoose`, `erp-scope.spec.ts`, `package.json`, `booking.schema.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `performance-summary.service.spec.ts`, `dependencies`, `home-data.integration.spec.ts`, `bookings.controller.ts`, `GstService`, `fixxer-code.ts`, `@nestjs/mongoose`, `assertValidCalendarDate`, `checkout.service.ts`, `ops-settings.service.ts`, `search.module.ts`, `technician-onboarding.controller.ts`, `technician-jobs.controller.ts`, `shop.module.ts`, `ops-queue.service.ts`, `gst.service.ts`, `bill-email.service.ts`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `admin.service.ts`, `case-promise.dto.ts`, `@nestjs/schedule`, `technician-onboarding.service.ts`, `AppliancesService`, `feedback.service.spec.ts`, `technician-jobs.service.ts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `RFC-2047`, `BUSINESS`, `TECHNICIAN` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `erp-scope.spec.ts`, `package.json`, `booking.schema.ts`, `technician-schedule.ts`, `UsersService`, `leads.service.ts`, `technician-engine.ts`, `performance-summary.service.spec.ts`, `dependencies`, `home-data.integration.spec.ts`, `TechniciansService`, `Prop`, `@nestjs/mongoose`, `checkout.service.ts`, `ops-settings.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `seed-5000-parts.js`, `shop.module.ts`, `ops-queue.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `gst.service.ts`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `TechnicianEngineService`, `seed.js`, `case-promise.dto.ts`, `technician-onboarding.service.ts`, `AppliancesService`, `fix-spare-part-unit-prices.js`, `feedback.service.spec.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `technician-jobs.service.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06843949701092558 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `AdminController`, `OpsController`, `ShopPartHelpController`, `AppliancesController`, `TechniciansService`, `FeedbackController`, `leads.service.ts`, `SettlementsController`, `TechnicianPartRequestsService`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `PerformanceSummaryController`, `CasePromiseController`, `VisitsController`, `OffersService`, `.update`, `.update`, `EmailPreviewController`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `OpsController` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._